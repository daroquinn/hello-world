// Cloud library test: the hosted planner on claude.ai keeps recipes in the `db` capability.
// claude.ai isn't reachable from tests, so this stands in a mock of window.claude (db, assets,
// downloads) backed by one store in Node, shared by several browser contexts ("devices").
// Usage: node tests/cloud.js <out-dir> <backup.json> [weeks.json]
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const [OUT, BACKUP, WEEKS] = process.argv.slice(2);
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');

function makeStore() { return { docs: new Map(), assets: new Map(), saves: [], calls: 0 }; }
function cmp(a, op, b) {
  switch (op) { case '==': return a === b; case '!=': return a !== b; case '>': return a > b; case '>=': return a >= b; case '<': return a < b; case '<=': return a <= b; case 'in': return b.includes(a); default: throw new Error('op ' + op); }
}
function handler(store) {
  return async (src, op, a) => {
    store.calls++;
    if (op === 'set') { if (JSON.stringify(a.body).length > 262144) throw new Error('invalid_argument: too big'); store.docs.set(a.path, JSON.parse(JSON.stringify(a.body))); return null; }
    if (op === 'delete') { store.docs.delete(a.path); return null; }
    if (op === 'get') { return store.docs.has(a.path) ? store.docs.get(a.path) : null; }
    if (op === 'query') {
      let rows = [...store.docs].filter(([p]) => p.startsWith(a.coll + '/') && p.split('/').length === a.coll.split('/').length + 1).map(([p, b]) => ({ id: p.split('/').pop(), body: b }));
      for (const [f, o, v] of a.where) rows = rows.filter((r) => r.body[f] !== undefined && cmp(r.body[f], o, v));
      if (a.orderBy) rows.sort((x, y) => (x.body[a.orderBy] < y.body[a.orderBy] ? -1 : x.body[a.orderBy] > y.body[a.orderBy] ? 1 : 0));
      else rows.sort((x, y) => (x.id < y.id ? -1 : 1));
      if (a.limit) { if (a.limit > 1000) throw new Error('invalid_argument: limit'); rows = rows.slice(0, a.limit); }
      return rows;
    }
    if (op === 'upload') { const id = 'a' + (store.assets.size + 1).toString(16).padStart(31, '0'); store.assets.set(id, { type: a.type, b64: a.b64 }); return { id, url: 'https://blobs.test/_blob/' + id, contentType: a.type, sizeBytes: Buffer.from(a.b64, 'base64').length }; }
    if (op === 'assetDelete') { return { deleted: store.assets.delete(a.id) }; }
    if (op === 'save') { store.saves.push({ filename: a.filename, size: a.size }); return { status: 'saved' }; }
    throw new Error('unknown op ' + op);
  };
}
// Runs in the page before its scripts: a window.claude like claude.ai's.
const MOCK = () => {
  const call = (op, a) => window.__mock(op, a);
  const snap = (id, body) => ({ id, exists: body != null, data: () => (body == null ? undefined : Object.freeze(JSON.parse(JSON.stringify(body)))), metadata: { fromCache: false, hasPendingWrites: false } });
  function query(coll, where = [], orderBy = null, limit = 0) {
    const q = {
      where: (f, o, v) => query(coll, where.concat([[f, o, v]]), orderBy, limit),
      orderBy: (f) => query(coll, where, f, limit),
      limit: (n) => query(coll, where, orderBy, n),
      async get() { const rows = await call('query', { coll, where, orderBy, limit }); const docs = rows.map((r) => snap(r.id, r.body)); return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false, hasPendingWrites: false }, docChanges: () => [] }; },
      onSnapshot(next) { let stop = false; const tick = async () => { if (stop) return; try { next(await q.get()); } catch (e) { /* ignore */ } setTimeout(tick, 400); }; tick(); return () => { stop = true; }; },
    };
    return q;
  }
  const doc = (p) => ({ id: p.split('/').pop(), path: p, get: async () => snap(p.split('/').pop(), await call('get', { path: p })), set: (body) => call('set', { path: p, body }), update: () => Promise.reject({ code: 'invalid_argument' }), delete: () => call('delete', { path: p }) });
  const db = { doc, collection: (c) => Object.assign(query(c), { path: c, doc: (id) => doc(c + '/' + id) }) };
  const toB64 = async (blob) => { const u8 = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const assets = { upload: async (blob) => call('upload', { type: blob.type, b64: await toB64(blob) }), delete: (id) => call('assetDelete', { id }), list: async () => ({ assets: [], usage: {} }) };
  const downloads = { save: async ({ filename, data }) => call('save', { filename, size: typeof data === 'string' ? data.length : data.size }) };
  const caps = { db, assets, downloads };
  window.claude = { use: (n) => new Promise((r) => setTimeout(() => r(caps[n] || null), 50)) };
};

async function device(browser, store, name) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(name + ': ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(name + ' console: ' + m.text()); });
  if (store) {
    await page.exposeBinding('__mock', handler(store));
    await page.addInitScript(MOCK);
    await ctx.route('https://blobs.test/**', (route) => { const id = route.request().url().split('/_blob/')[1]; const a = store.assets.get(id); return a ? route.fulfill({ status: 200, contentType: a.type, body: Buffer.from(a.b64, 'base64') }) : route.fulfill({ status: 404, body: '' }); });
  }
  await page.goto(URL);
  return { ctx, page, errs };
}
const ready = (page) => page.waitForFunction(() => window.MP_STORE && MP_STORE.status().state === 'ready', null, { timeout: 30000 }).then(() => page.waitForTimeout(800));
const count = (store, prefix) => [...store.docs.keys()].filter((k) => k.startsWith(prefix + '/')).length;
const ok = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };

(async () => {
  const browser = await chromium.launch();
  const bk = JSON.parse(fs.readFileSync(BACKUP));
  const cloud = makeStore();

  // 1. Device A: empty cloud library; restore a backup into it.
  const A = await device(browser, cloud, 'A');
  await ready(A.page);
  ok(await A.page.evaluate(() => MP_STORE.status().mode) === 'cloud', 'A uses the cloud library');
  ok(await A.page.isHidden('#cloudNote'), 'no move offer when this browser has nothing');
  ok(await A.page.evaluate(() => document.querySelector('.tabs button.active').dataset.tab) === 'prices', 'the hosted page opens on Prices & pantry');
  ok(await A.page.isVisible('#exportData'), 'the backup button is on screen when it opens');
  await A.page.click('[data-tab="prices"]');
  const t0 = Date.now();
  await A.page.setInputFiles('#importData', BACKUP);
  await A.page.waitForFunction(() => /^Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 300000 });
  console.log('   restore took', ((Date.now() - t0) / 1000).toFixed(1), 's;', await A.page.textContent('#dataStatus'));
  ok(count(cloud, 'recipes') === bk.recipes.length, `cloud has all ${bk.recipes.length} recipes (${count(cloud, 'recipes')})`);
  ok(cloud.docs.has('kv/custom') && cloud.docs.get('kv/custom').value.length === bk.custom.length, 'custom items saved as a setting');
  await A.page.waitForFunction(() => /all changes saved/.test(document.querySelector('#cloudState').textContent), null, { timeout: 60000 });
  console.log('   status:', await A.page.textContent('#cloudState'));

  // 2. Device B, a different browser with nothing stored: sees the same library.
  const B = await device(browser, cloud, 'B');
  await ready(B.page);
  const nB = await B.page.evaluate(() => MP_STORE.all('recipes').then((r) => r.length));
  ok(nB === bk.recipes.length, `B loads ${nB} recipes from the cloud`);
  ok((await B.page.evaluate(() => indexedDB.databases ? indexedDB.databases().then((d) => d.length) : -1)) >= 0, 'B ran');
  const sample = bk.recipes.find((r) => r.ingredients && r.ingredients.length > 5);
  const same = await B.page.evaluate((id) => MP_STORE.get('recipes', id), sample.id);
  ok(JSON.stringify(same) === JSON.stringify(cloud.docs.get('recipes/' + sample.id)), 'a recipe reads back exactly');

  // 3. A change on B reaches A while A is open (plan via a weeks file, or by adding a recipe).
  if (WEEKS) {
    await B.page.click('[data-tab="prices"]');
    await B.page.setInputFiles('#importData', WEEKS);
    await B.page.waitForTimeout(500);
    await B.page.click('[data-tab="plan"]'); await B.page.waitForTimeout(400);
    await B.page.click('#weekUse'); await B.page.waitForTimeout(300);
    if (await B.page.isVisible('#weekUse')) { const t = await B.page.textContent('#weekUse'); if (/again|Replace/i.test(t)) await B.page.click('#weekUse'); }
    await B.page.waitForTimeout(800);
  } else {
    await B.page.evaluate(async (id) => { const p = await MP_STORE.getKV('plan', []); p.push({ recipeId: id, scale: 1 }); await MP_STORE.setKV('plan', p); }, sample.id);
  }
  const planB = await B.page.evaluate(() => MP_STORE.getKV('plan', []).then((p) => p.length));
  await B.page.evaluate(() => MP_STORE.idle());
  await A.page.click('[data-tab="recipes"]');
  await A.page.waitForFunction((n) => document.querySelector('#planCount').textContent.trim() === String(n), planB, { timeout: 15000 }).catch(() => {});
  ok((await A.page.textContent('#planCount')).trim() === String(planB), `A's plan updated live from B (${planB} dinners)`);
  if (WEEKS) ok(await A.page.evaluate(() => MP_STORE.getKV('weeks', null).then((w) => !!(w && w.weeks && w.weeks.length === 52))), 'weeks file reached A');

  // 4. Upload a screenshot on A: its original goes to the cloud's file store, and B can open it.
  const png = path.join(OUT, 'cloud-test-recipe.png');
  await A.page.setContent('<div style="font:22px sans-serif;padding:20px;width:600px;background:#fff">Test Bean Stew<br>Serves 4<br>Ingredients<br>1 can black beans<br>1 onion<br>2 cups vegetable broth</div>');
  await A.page.locator('div').screenshot({ path: png });
  await A.page.goto(URL); await ready(A.page);
  await A.page.setInputFiles('#fileInput', png);
  await A.page.waitForFunction(() => /Added|added|no new/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 60000 });
  console.log('   upload:', (await A.page.textContent('#uploadStatus')).slice(0, 160));
  await A.page.evaluate(() => MP_STORE.idle());
  ok(cloud.assets.size === 1 && count(cloud, 'files') === 1, 'original uploaded to the cloud');
  await B.page.waitForTimeout(2500); // B hears about it through A's change log
  const fileId = [...cloud.docs.keys()].find((k) => k.startsWith('files/')).split('/')[1];
  const got = await B.page.evaluate((id) => MP_STORE.get('files', id).then((f) => f && f.blob.size), fileId);
  ok(got > 1000, `B reads the original back (${got} bytes)`);

  // 5. Back up data on the hosted page saves through the Claude app.
  await A.page.click('[data-tab="prices"]');
  await A.page.click('#exportData');
  await A.page.click('#downloadBackup');
  await A.page.waitForTimeout(500);
  ok(cloud.saves.length === 1 && cloud.saves[0].size > 1e6, `backup file saved through claude.ai (${cloud.saves[0] && cloud.saves[0].filename})`);

  // 6. Delete a recipe on B: gone from the cloud and from A.
  await B.page.evaluate((id) => MP_STORE.del('recipes', id).then(() => MP_STORE.idle()), sample.id);
  ok(!cloud.docs.has('recipes/' + sample.id), 'delete reaches the cloud');
  await A.page.waitForTimeout(2500);
  ok(await A.page.evaluate((id) => MP_STORE.get('recipes', id).then((r) => !r), sample.id), 'and A forgets it');

  // 7. A browser that used the planner before (local copy) moves its library to an empty cloud.
  const cloud2 = makeStore();
  const C = await device(browser, null, 'C-local');
  await ready(C.page);
  ok(await C.page.evaluate(() => MP_STORE.status().mode) === 'local', 'no claude.ai: local mode');
  await C.page.click('[data-tab="prices"]');
  await C.page.setInputFiles('#importData', BACKUP);
  await C.page.waitForFunction(() => /^Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 300000 });
  await C.page.click('[data-tab="recipes"]');
  await C.page.setInputFiles('#fileInput', png);
  await C.page.waitForFunction(() => /Added|added/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 60000 });
  // Same browser (same storage), now opened on claude.ai.
  const page2 = await C.ctx.newPage();
  page2.on('pageerror', (e) => C.errs.push('C2: ' + e.message));
  await page2.exposeBinding('__mock', handler(cloud2)); await page2.addInitScript(MOCK);
  await page2.route('https://blobs.test/**', (route) => { const a = cloud2.assets.get(route.request().url().split('/_blob/')[1]); return a ? route.fulfill({ status: 200, contentType: a.type, body: Buffer.from(a.b64, 'base64') }) : route.fulfill({ status: 404, body: '' }); });
  await page2.goto(URL); await ready(page2);
  ok(await page2.isVisible('#cloudMove'), 'offers to move this browser’s recipes');
  console.log('   offer:', (await page2.textContent('#cloudNote')).replace(/\s+/g, ' ').trim().slice(0, 200));
  await page2.click('#cloudMove');
  await page2.waitForFunction(() => /^Moved/.test(document.querySelector('#cloudNote').textContent.trim()), null, { timeout: 300000 });
  console.log('   ', (await page2.textContent('#cloudNote')).replace(/\s+/g, ' ').trim());
  ok(count(cloud2, 'recipes') === bk.recipes.length + 1, 'all recipes moved');
  ok(cloud2.assets.size === 1 && count(cloud2, 'files') === 1, 'its original file moved too');
  ok(cloud2.docs.has('kv/custom') && !cloud2.docs.has('kv/backupHandle'), 'settings moved, this-browser-only ones kept back');
  await page2.screenshot({ path: path.join(OUT, 'cloud-moved.png') });

  // 7b. Claude drops recipes read from chat photos into the inbox: both devices get them once.
  const before = count(cloud, 'recipes');
  cloud.docs.set('inbox/photos-1', { id: 'photos-1', t: Date.now(), file: { app: 'meal-planner', kind: 'recipes', title: 'Photos from chat', recipes: [
    { id: 'photo-test-dal', title: 'Test Red Lentil Dal', servings: 4, tags: ['Indian', 'vegan'], text: 'Simmer.', ingredients: [{ raw: '1 cup red lentils' }, { raw: '1 tsp cumin seeds' }] },
    { id: 'photo-test-salad', title: 'Test Carrot Salad', ingredients: [{ raw: '3 carrots' }] }] } });
  await A.page.waitForFunction(() => /Added 2 recipes from Claude/.test(document.querySelector('#cloudNote').textContent), null, { timeout: 15000 });
  console.log('   note:', (await A.page.textContent('#cloudNote')).trim());
  await A.page.waitForTimeout(3000);
  ok(!cloud.docs.has('inbox/photos-1'), 'inbox item removed once added');
  ok(count(cloud, 'recipes') === before + 2, 'two recipes saved to the library, not twice');
  await B.page.waitForFunction(() => MP_STORE.get('recipes', 'photo-test-dal').then(Boolean), null, { timeout: 15000 }).catch(() => {});
  ok(await B.page.evaluate(() => MP_STORE.get('recipes', 'photo-test-dal').then(Boolean)), 'the other device has them too');
  ok(await A.page.evaluate(() => MP_STORE.get('recipes', 'photo-test-dal').then((r) => r.tags.join(',') === 'Indian,vegan' && r.ingredients.length === 2)), 'tags and ingredient lines kept');

  // 7c. Ingredient notes for Prices & pantry arrive the same way, and are added, not replaced.
  cloud.docs.set('inbox/notes-1', { id: 'notes-1', t: Date.now(), file: { app: 'meal-planner', kind: 'guides', title: 'Test notes', source: 'Test book',
    guides: [{ itemIds: ['leeks'], names: [], sections: [{ kind: 'store', label: 'Test: Store', text: 'Test leek storage note.' }] },
      { itemIds: [], names: ['no such thing'], sections: [{ kind: 'other', text: 'x' }] }] } });
  await A.page.waitForFunction(() => /Added 1 ingredient note to 1 item/.test(document.querySelector('#cloudNote').textContent), null, { timeout: 15000 });
  console.log('   note:', (await A.page.textContent('#cloudNote')).replace(/\s+/g, ' ').trim());
  await A.page.waitForTimeout(3000);
  ok(!cloud.docs.has('inbox/notes-1'), 'notes inbox item removed once added');
  ok(/1 matched no item/.test(await A.page.textContent('#cloudNote')), 'unmatched note entry reported');
  ok([...cloud.docs].some(([p, b]) => p.startsWith('kv/guides') && JSON.stringify(b).includes('Test leek storage note.')), 'note saved to the cloud library');

  // 8. Phone width, and the status line.
  await A.page.setViewportSize({ width: 390, height: 860 });
  await A.page.click('[data-tab="recipes"]'); await A.page.waitForTimeout(400);
  ok(await A.page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'no sideways scroll on a phone');
  await A.page.screenshot({ path: path.join(OUT, 'cloud-phone.png') });
  console.log('   status:', await A.page.textContent('#cloudState'), '| calls to the store:', cloud.calls);

  const errs = [...A.errs, ...B.errs, ...C.errs].filter((e) => !/text-recognition|ERR_TUNNEL|jsdelivr/.test(e)); // text recognition's CDN is blocked here
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
