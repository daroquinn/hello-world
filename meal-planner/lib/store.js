/* Storage for the planner.
 *
 * Two places to keep things, chosen once when the page opens (MP_STORE.ready):
 *  - local: IndexedDB in this browser (the downloaded copy, or when the cloud can't be reached).
 *  - cloud: the hosted planner on claude.ai keeps your library in its own private store there
 *    (the `db` capability: one document per recipe and per setting; original files as `assets`),
 *    so it doesn't depend on any one browser. Everything is also cached in memory, so the app
 *    reads instantly and writes are sent in the background, a few at a time, retried if the
 *    connection drops. Other devices hear about changes through a small per-device change log.
 *
 * The app only uses the same few calls either way: all, get, put, del, clear, keys, getKV, setKV,
 * plus putMany for big restores.
 */
(function (root) {
  const DB_NAME = 'meal-planner';
  // Settings that belong to this browser only, never sent to the cloud.
  const LOCAL_KV = new Set(['backupHandle', 'folderHandle', 'lastBackup']);
  const CHUNK = 200000; // a document holds at most 256 KiB; longer settings are split
  const LOG_KEEP = 300;

  // ---------- IndexedDB ----------
  let dbp = null;
  function idb() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const d = req.result;
        d.createObjectStore('recipes', { keyPath: 'id' });
        d.createObjectStore('files', { keyPath: 'id' });
        d.createObjectStore('kv', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbp;
  }
  async function tx(store, mode, fn) {
    const d = await idb();
    return new Promise((resolve, reject) => {
      const t = d.transaction(store, mode);
      const s = t.objectStore(store);
      const r = fn(s);
      t.oncomplete = () => resolve(r && 'result' in r ? r.result : undefined);
      t.onerror = () => reject(t.error);
    });
  }
  const local = {
    all: (store) => tx(store, 'readonly', (s) => s.getAll()),
    get: (store, key) => tx(store, 'readonly', (s) => s.get(key)),
    put: (store, val) => tx(store, 'readwrite', (s) => s.put(val)),
    del: (store, key) => tx(store, 'readwrite', (s) => s.delete(key)),
    clear: (store) => tx(store, 'readwrite', (s) => s.clear()),
    keys: (store) => tx(store, 'readonly', (s) => s.getAllKeys()),
    count: (store) => tx(store, 'readonly', (s) => s.count()),
  };

  // ---------- cloud ----------
  let cdb = null, cassets = null;
  const cache = { recipes: new Map(), kv: new Map(), files: new Map() }; // id -> JSON text (files: {assetId,url,type,size})
  const status = { mode: 'local', state: 'starting', pending: 0, failed: 0, error: '', loaded: 0, cloudMissing: false, uncertain: false };
  const device = (() => {
    let d = null;
    try { d = localStorage.getItem('mp-device'); } catch (e) { /* not remembered */ }
    if (!d) { d = 'd' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); try { localStorage.setItem('mp-device', d); } catch (e) { /* ignore */ } }
    return d;
  })();
  const SAFE = /^[A-Za-z0-9_\-~:@+]{1,180}$/;
  const docId = (id) => { const s = String(id); return SAFE.test(s) && s !== '.' && s !== '..' ? s : 'x~' + [...s].map((c) => c.codePointAt(0).toString(36)).join('-').slice(0, 170); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const note = () => { if (api.onStatus) try { api.onStatus({ ...status }); } catch (e) { /* ignore */ } };
  const errCode = (e) => (e && e.code) || 'unavailable';

  async function retrying(fn, tries = 6) {
    let wait = 500;
    for (let i = 0; ; i++) {
      try { return await fn(); } catch (e) {
        const c = errCode(e);
        const again = c === 'unavailable' || c === 'resource_exhausted' || c === 'rate_limited' || c === 'store_unavailable' || c === 'upstream_error';
        if (!again || i >= tries - 1) throw e;
        await sleep(wait + Math.random() * wait); wait = Math.min(wait * 2, 15000);
      }
    }
  }

  // Read a whole collection, a page at a time (a query returns at most 1000 documents).
  async function readAll(coll) {
    const out = []; let last = ''; let uncertain = false;
    for (;;) {
      const q = cdb.collection(coll).where('id', '>', last).orderBy('id').limit(400);
      const snap = await retrying(() => q.get());
      if (snap.metadata && snap.metadata.fromCache) uncertain = true;
      for (const d of snap.docs) out.push(d.data());
      if (snap.size < 400) break;
      last = String(snap.docs[snap.docs.length - 1].data().id);
    }
    return { docs: out, uncertain };
  }

  // ---------- write queue ----------
  // One write at a time per document; the newest value wins; a few documents at once.
  const queue = new Map(); // path -> { op, run }
  const inflight = new Set();
  const failed = new Map();
  let changed = []; // for this device's change log
  const MAX_AT_ONCE = 5;
  let idleWaiters = [];
  function enqueue(path, job) {
    queue.set(path, job); failed.delete(path);
    status.pending = queue.size + inflight.size; note();
    pump();
  }
  function pump() {
    for (const [path, job] of queue) {
      if (inflight.size >= MAX_AT_ONCE) break;
      if (inflight.has(path)) continue;
      queue.delete(path); inflight.add(path);
      retrying(job.run).then(() => {
        if (job.log) changed.push(job.log);
      }, (e) => {
        failed.set(path, job);
        status.error = (e && e.message) || errCode(e);
        if (errCode(e) === 'quota_exceeded' || errCode(e) === 'quota_or_state') status.error = 'Your cloud library is full: ' + status.error;
        console.error('cloud save failed', path, e);
      }).finally(() => {
        inflight.delete(path);
        status.pending = queue.size + inflight.size; status.failed = failed.size;
        if (!status.pending && changed.length) writeLog();
        note(); pump();
        if (!status.pending) { idleWaiters.forEach((f) => f()); idleWaiters = []; }
      });
    }
  }
  let logWriting = false, logAgain = false, myLog = [];
  async function writeLog() {
    if (logWriting) { logAgain = true; return; }
    logWriting = true;
    try {
      const t = Date.now();
      myLog = myLog.concat(changed.map((c) => ({ ...c, t }))).slice(-LOG_KEEP); changed = [];
      await retrying(() => cdb.doc('log/' + device).set({ id: device, t, recent: myLog }));
    } catch (e) { /* other devices see these changes on their next open */ }
    logWriting = false;
    if (logAgain) { logAgain = false; writeLog(); }
  }

  function kvDocs(key, value) {
    const text = JSON.stringify(value === undefined ? null : value);
    if (text.length <= CHUNK) return [{ id: docId(key), key, value: value === undefined ? null : value }];
    const parts = [];
    for (let i = 0; i < text.length; i += CHUNK) parts.push(text.slice(i, i + CHUNK));
    return parts.map((s, i) => ({ id: i ? docId(key) + '~part' + i : docId(key), key, part: i, parts: parts.length, s }));
  }
  let kvParts = new Map(); // key -> number of documents it used last time
  function cloudPutKV(key, value) {
    cache.kv.set(key, JSON.stringify(value === undefined ? null : value));
    const docs = kvDocs(key, value);
    const before = kvParts.get(key) || 1;
    kvParts.set(key, docs.length);
    // Send the parts as one job so a long setting is never half-written.
    enqueue('kv/' + docId(key), { log: { s: 'kv', id: key }, run: async () => {
      for (const d of docs) await cdb.doc('kv/' + d.id).set(d);
      for (let i = docs.length; i < before; i++) await cdb.doc('kv/' + docId(key) + '~part' + i).delete();
    } });
  }
  function cloudPutRecipe(r) {
    const text = JSON.stringify(r);
    if (text.length > 250000) throw Object.assign(new Error(`“${r.title || r.id}” is too long to save in the cloud`), { code: 'invalid_argument' });
    cache.recipes.set(r.id, text);
    const body = JSON.parse(text);
    enqueue('recipes/' + docId(r.id), { log: { s: 'recipes', id: r.id }, run: () => cdb.doc('recipes/' + docId(r.id)).set(body) });
  }
  function cloudDelRecipe(id) {
    cache.recipes.delete(id);
    enqueue('recipes/' + docId(id), { log: { s: 'recipes', id, del: true }, run: () => cdb.doc('recipes/' + docId(id)).delete() });
  }
  async function cloudPutFile(val) {
    if (!cassets) throw Object.assign(new Error('original files can’t be saved in the cloud here'), { code: 'not_granted' });
    const old = cache.files.get(val.id);
    const blob = val.blob;
    const up = await retrying(() => cassets.upload(blob));
    const meta = { id: String(val.id), assetId: up.id, url: up.url, type: blob.type || up.contentType, size: up.sizeBytes };
    cache.files.set(val.id, meta);
    enqueue('files/' + docId(val.id), { log: { s: 'files', id: val.id }, run: () => cdb.doc('files/' + docId(val.id)).set(meta) });
    if (old && old.assetId !== meta.assetId) cassets.delete(old.assetId).catch(() => {});
  }
  function cloudDelFile(id) {
    const old = cache.files.get(id);
    cache.files.delete(id);
    if (!old) return;
    enqueue('files/' + docId(id), { log: { s: 'files', id, del: true }, run: () => cdb.doc('files/' + docId(id)).delete() });
    if (cassets) cassets.delete(old.assetId).catch(() => {});
  }
  async function cloudGetFile(id) {
    const m = cache.files.get(id);
    if (!m) return undefined;
    const res = await fetch(m.url);
    if (!res.ok) throw new Error('the original file couldn’t be loaded (' + res.status + ')');
    const b = await res.blob();
    return { id, blob: b.type ? b : new Blob([b], { type: m.type || 'application/pdf' }) };
  }

  function loadKV(docs) {
    const parts = new Map();
    for (const d of docs) {
      if (d.part == null) { cache.kv.set(d.key, JSON.stringify(d.value === undefined ? null : d.value)); kvParts.set(d.key, 1); continue; }
      if (!parts.has(d.key)) parts.set(d.key, []);
      parts.get(d.key)[d.part] = d;
    }
    for (const [key, ps] of parts) {
      const n = ps[0] && ps[0].parts;
      if (!n || ps.length < n || ps.slice(0, n).some((x) => !x)) continue; // half-written: keep what was there
      cache.kv.set(key, ps.slice(0, n).map((x) => x.s).join('')); kvParts.set(key, n);
    }
  }

  // Changes saved on other devices, heard through their change logs.
  const seenLog = new Map();
  let remote = { recipes: new Set(), kv: new Set(), files: new Set() };
  function watchLogs() {
    let first = true;
    cdb.collection('log').onSnapshot(async (snap) => {
      const fetches = [];
      for (const d of snap.docs) {
        const body = d.data(); if (!body || body.id === device) continue;
        const since = seenLog.get(body.id);
        seenLog.set(body.id, body.t || 0);
        if (first || since == null) continue; // what was there when we loaded is already in hand
        for (const c of body.recent || []) if ((c.t || 0) > since && remote[c.s]) { remote[c.s].add(c.id); fetches.push(c); }
      }
      first = false;
      if (!fetches.length) return;
      let n = 0;
      for (const c of fetches) {
        try {
          const path = (c.s === 'kv' ? 'kv/' : c.s + '/') + docId(c.id);
          if (queue.has(path) || inflight.has(path)) continue; // this device has a newer edit waiting
          if (c.s === 'kv') {
            const { docs } = { docs: (await retrying(() => cdb.collection('kv').where('key', '==', c.id).get())).docs.map((x) => x.data()) };
            if (!docs.length) cache.kv.delete(c.id); else loadKV(docs);
          } else {
            const snap1 = await retrying(() => cdb.doc(path).get());
            if (!snap1.exists) { cache[c.s].delete(c.id); } else cache[c.s].set(c.id, c.s === 'files' ? snap1.data() : JSON.stringify(snap1.data()));
          }
          n++;
        } catch (e) { /* picked up on the next open */ }
      }
      if (n && api.onRemoteChange) { const r = remote; remote = { recipes: new Set(), kv: new Set(), files: new Set() }; api.onRemoteChange({ recipes: [...r.recipes], kv: [...r.kv], files: [...r.files] }); }
    }, () => { /* live updates stop; changes still arrive on the next open */ });
  }

  async function startCloud() {
    const c = root.claude;
    if (!c || typeof c.use !== 'function') return false;
    status.state = 'connecting'; note();
    const timeout = (ms) => new Promise((r) => setTimeout(() => r('timeout'), ms));
    const got = await Promise.race([c.use('db'), timeout(20000)]).catch(() => null);
    if (!got || got === 'timeout') { status.cloudMissing = true; return false; }
    cdb = got;
    cassets = await Promise.race([c.use('assets'), timeout(10000)]).catch(() => null);
    if (cassets === 'timeout') cassets = null;
    status.state = 'loading'; note();
    const [r, k, f, l] = await Promise.all([readAll('recipes'), readAll('kv'), readAll('files'), retrying(() => cdb.collection('log').get())]);
    for (const x of r.docs) if (x && x.id != null) cache.recipes.set(x.id, JSON.stringify(x));
    loadKV(k.docs);
    for (const x of f.docs) if (x && x.id != null) cache.files.set(x.id, x);
    for (const d of l.docs) { const b = d.data(); if (b && b.id) { seenLog.set(b.id, b.t || 0); if (b.id === device) myLog = b.recent || []; } }
    status.uncertain = r.uncertain || k.uncertain || (l.metadata && l.metadata.fromCache);
    status.loaded = cache.recipes.size;
    status.mode = 'cloud';
    watchLogs();
    return true;
  }

  // Recipes Claude adds from chat arrive in the `inbox` collection as recipe files
  // ({ id, t, file: { app, kind: 'recipes', title, recipes } }). The app merges each one, then
  // removes it, so every device sees it once and the library keeps the result.
  function watchInbox(cb) {
    if (status.mode !== 'cloud') return;
    const busy = new Set();
    cdb.collection('inbox').onSnapshot((snap) => {
      for (const d of snap.docs) {
        const body = d.data(); const id = body && body.id;
        if (!id || busy.has(id)) continue;
        busy.add(id);
        Promise.resolve(cb(body)).then(() => retrying(() => cdb.doc('inbox/' + docId(id)).delete()))
          .catch((e) => console.error('inbox item not added', e))
          .finally(() => setTimeout(() => busy.delete(id), 60000));
      }
    }, () => { /* checked again on the next open */ });
  }

  const api = {
    status: () => ({ ...status, assets: !!cassets }),
    watchInbox,
    device,
    async all(store) {
      if (status.mode !== 'cloud') return local.all(store);
      if (store === 'kv') return [...cache.kv].map(([key, v]) => ({ key, value: JSON.parse(v) }));
      if (store === 'files') return [...cache.files.keys()].map((id) => ({ id }));
      return [...cache[store].values()].map((t) => JSON.parse(t));
    },
    async get(store, key) {
      if (status.mode !== 'cloud' || (store === 'kv' && LOCAL_KV.has(key))) return local.get(store, key);
      if (store === 'files') return cloudGetFile(key);
      if (store === 'kv') return cache.kv.has(key) ? { key, value: JSON.parse(cache.kv.get(key)) } : undefined;
      const t = cache[store].get(key); return t ? JSON.parse(t) : undefined;
    },
    // onWrite (set by the app) hears about every save, so it can schedule a folder backup.
    async put(store, val) {
      if (status.mode !== 'cloud' || (store === 'kv' && LOCAL_KV.has(val.key))) { const r = await local.put(store, val); if (api.onWrite) api.onWrite(store, val); return r; }
      if (store === 'kv') cloudPutKV(val.key, val.value);
      else if (store === 'files') await cloudPutFile(val);
      else cloudPutRecipe(val);
      if (api.onWrite) api.onWrite(store, val);
    },
    // Many records at once (restoring a backup), with progress: onProgress(done, total).
    async putMany(store, vals, onProgress) {
      if (status.mode !== 'cloud') {
        let i = 0;
        for (const v of vals) { await local.put(store, v); if (onProgress && ++i % 50 === 0) onProgress(i, vals.length); }
        if (vals.length && api.onWrite) api.onWrite(store, vals[vals.length - 1]);
        return;
      }
      for (const v of vals) { if (store === 'recipes') cloudPutRecipe(v); else await api.put(store, v); }
      const total = vals.length;
      while (status.pending) {
        if (onProgress) onProgress(Math.max(0, total - status.pending), total);
        await new Promise((r) => { idleWaiters.push(r); setTimeout(r, 700); });
      }
      if (onProgress) onProgress(total, total);
      if (vals.length && api.onWrite) api.onWrite(store, vals[vals.length - 1]);
    },
    async del(store, key) {
      if (status.mode !== 'cloud' || (store === 'kv' && LOCAL_KV.has(key))) { const r = await local.del(store, key); if (api.onWrite) api.onWrite(store, { key }); return r; }
      if (store === 'files') cloudDelFile(key);
      else if (store === 'recipes') cloudDelRecipe(key);
      else { cache.kv.delete(key); const n = kvParts.get(key) || 1; enqueue('kv/' + docId(key), { log: { s: 'kv', id: key, del: true }, run: async () => { for (let i = 0; i < n; i++) await cdb.doc('kv/' + docId(key) + (i ? '~part' + i : '')).delete(); } }); }
      if (api.onWrite) api.onWrite(store, { key });
    },
    async clear(store) {
      if (status.mode !== 'cloud') return local.clear(store);
      for (const k of [...cache[store].keys()]) await api.del(store, k);
    },
    async keys(store) {
      if (status.mode !== 'cloud') return local.keys(store);
      return [...cache[store].keys()];
    },
    async getKV(key, fallback) { const r = await api.get('kv', key); return r ? r.value : fallback; },
    setKV: (key, value) => api.put('kv', { key, value }),
    // Try failed cloud saves again.
    retry() { for (const [path, job] of failed) { failed.delete(path); queue.set(path, job); } status.failed = 0; status.error = ''; status.pending = queue.size + inflight.size; note(); pump(); },
    // Resolves when every change has reached the cloud (or failed).
    idle() { return status.pending ? new Promise((r) => idleWaiters.push(r)) : Promise.resolve(); },
    // What this browser kept before the cloud library existed (hosted page only).
    async localCounts() {
      try { return { recipes: await local.count('recipes'), files: await local.count('files'), kv: await local.count('kv') }; } catch (e) { return { recipes: 0, files: 0, kv: 0 }; }
    },
    // Copy this browser's library into the cloud. Original files go last; if there's no room for
    // them the recipes and settings are still moved. onProgress(text).
    async moveLocalToCloud(onProgress) {
      if (status.mode !== 'cloud') throw new Error('the cloud library isn’t connected');
      const recipes = await local.all('recipes');
      const kv = (await local.all('kv')).filter((x) => !LOCAL_KV.has(x.key));
      for (const x of kv) cloudPutKV(x.key, x.value);
      await api.putMany('recipes', recipes, (d, t) => onProgress && onProgress(`Moving recipes to your cloud library: ${d} of ${t}…`));
      let files = 0, skipped = 0, why = '';
      const ids = await local.keys('files');
      for (const id of ids) {
        if (cache.files.has(id)) { files++; continue; }
        try {
          const f = await local.get('files', id);
          if (f && f.blob) { await cloudPutFile(f); files++; }
          if (onProgress) onProgress(`Moving original files: ${files + skipped} of ${ids.length}…`);
        } catch (e) {
          skipped++; why = (e && e.message) || errCode(e);
          if (errCode(e) === 'quota_or_state' || errCode(e) === 'not_granted') { skipped += ids.length - files - skipped; break; }
        }
      }
      await api.idle();
      return { recipes: recipes.length, settings: kv.length, files, skipped, why };
    },
  };
  api.ready = (async () => {
    try { if (await startCloud()) { status.state = 'ready'; note(); return 'cloud'; } } catch (e) {
      console.error('cloud library unavailable', e);
      status.cloudMissing = true; status.error = (e && e.message) || errCode(e);
    }
    status.mode = 'local'; status.state = 'ready'; note();
    return 'local';
  })();
  // Leaving with changes not yet in the cloud: ask first.
  root.addEventListener && root.addEventListener('beforeunload', (e) => { if (status.mode === 'cloud' && status.pending) { e.preventDefault(); e.returnValue = ''; } });
  root.MP_STORE = api;
})(window);
