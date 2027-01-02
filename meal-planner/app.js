/* Meal Planner UI. Plain JavaScript, no build step. */
(function () {
  const { CATALOG, SECTION_ORDER } = window.MP_CATALOG;
  const P = window.MP_PARSE;
  const PL = window.MP_PLANNER;
  const S = window.MP_STORE;
  const PDFJS_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';
  const PDFJS_WORKER = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';

  const state = {
    recipes: [],
    plan: [],          // [{ recipeId, scale }]
    pantry: new Set(), // item ids you already have
    overrides: {},     // itemId -> { price, label, size }
    custom: [],        // user-added catalog items
    checked: new Set(),
    hasFile: new Set(), // recipe ids whose original file is saved in the planner
    includeOptional: true,
    guides: {},        // itemId -> your guide (null = built-in guide deleted)
    weeks: null,       // a themed-weeks file you loaded: { title, weeks: [{ start, theme, anniversary, dinners }] }
    bought: [],        // [{ id, itemId, amount (base units), qty, unit, addedAt }] bought without a plan
    priceLog: {},      // 'itemId|size' -> [[price, isoDate], ...]: every shelf price you typed, oldest first
    catalog: [],
    match: null,
  };

  // ---------- helpers ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const APP_VERSION = '2027-01-02d'; // shown under the backup buttons, so you can tell which copy you have
  const money = (n) => `$${(Math.round(n * 100) / 100).toFixed(2)}`;
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  // Link to the exact product when we have one, otherwise an H-E-B search.
  const hebLink = (item, pkg) => (pkg && pkg.url) || (item && item.pkg && item.pkg.url) || `https://www.heb.com/search?q=${encodeURIComponent(item ? item.name : '')}`;

  // Your price edits sit on top of the built-in catalog. For items sold in several sizes,
  // edits to the first (smallest) size are stored as before; others go in `opts[index]`.
  // An edit made in the item editor stores the full item (name, words, section, sizes…);
  // quick price/label edits in the table store just those fields.
  let catalogVersion = 0;
  let rawMatch = null, matchWords = '';
  function rebuildCatalog() {
    catalogVersion++;
    const pick = (o) => Object.fromEntries(['price', 'label', 'size', 'priceAt'].filter((k) => o[k] != null).map((k) => [k, o[k]]));
    state.catalog = CATALOG.concat(state.custom).map((it) => {
      const custom = state.custom.includes(it);
      const o = state.overrides[it.id];
      let out = custom ? { ...it, _userAliases: true } : it;
      if (!o) return out;
      const pkgs = Array.isArray(o.pkgs) && o.pkgs.length
        ? [...o.pkgs].sort((a, b) => a.size - b.size)
        : (it.pkgs || [it.pkg]).map((p, k) => ({ ...p, ...(k === 0 ? pick(o) : {}), ...pick((o.opts || {})[k] || {}) }));
      out = { ...out, pkg: pkgs[0], pkgs: pkgs.length > 1 ? pkgs : undefined };
      if (o.name) out.name = o.name;
      if (Array.isArray(o.aliases)) {
        // Only the words you added get priority over other items, not the built-in ones you kept.
        const builtIn = new Set((it.aliases || []).map(P.fold));
        out.aliases = o.aliases;
        out._userWords = new Set(o.aliases.map(P.fold).filter((w) => !builtIn.has(w)));
      }
      if (o.cat) out.cat = o.cat;
      if ('note' in o) out.note = o.note || undefined;
      if ('sold' in o) out.sold = o.sold === 'weight' ? 'weight' : undefined;
      if ('minBuy' in o) out.minBuy = o.minBuy || undefined;
      if ('cup' in o) { out.conv = { ...(it.conv || {}) }; if (o.cup > 0) out.conv.cup = o.cup; else delete out.conv.cup; }
      return out;
    });
    // Index items by id, and only rebuild the word matcher when matching words change
    // (a price edit keeps every remembered match). The matcher's answers are mapped to the
    // current version of each item, so prices are always up to date.
    state.byId = new Map(state.catalog.map((i) => [i.id, i]));
    seedPriceLog();
    const words = state.catalog.map((i) => i.id + ':' + (i.aliases || []).join('|') + (i._userAliases ? '*' : '') + (i._userWords && i._userWords.size ? '+' + [...i._userWords].join('|') : '')).join(';');
    if (!rawMatch || words !== matchWords) { rawMatch = P.buildMatcher(state.catalog); matchWords = words; }
    state.match = (ing) => { const it = rawMatch(ing); return it ? state.byId.get(it.id) || null : null; };
  }
  // Where a package's price came from: typed in by you (priceAt = when, if known) or the built-in estimate.
  const BUILTIN = new Map(CATALOG.map((i) => [i.id, i]));
  function priceSource(item, p) {
    if (p.priceAt) return { manual: true, at: p.priceAt };
    const b = BUILTIN.get(item.id);
    if (!b) return { manual: true, at: null }; // an item you added: you gave it its price
    const same = (b.pkgs || [b.pkg]).some((x) => x.size === p.size && x.price === p.price);
    return same ? { manual: false } : { manual: true, at: null }; // changed before dates were kept
  }
  const fmtDay = (iso) => {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) });
  };
  function priceSourceHtml(item, p) {
    const src = priceSource(item, p);
    if (!src.manual) return '<div class="psrc est" title="Built-in estimate for H-E-B Riverside Dr. Type the shelf price to replace it.">Estimate</div>';
    const when = src.at ? fmtDay(src.at).replace(/ /g, '\u00a0') : '';
    const full = src.at ? new Date(src.at).toLocaleString() : '';
    return `<div class="psrc mine" title="${src.at ? `You last set this price on ${esc(full)}` : 'You set this price (before the app kept dates)'}">✓ Your price${when ? ` · ${esc(when)}` : ''}</div>`;
  }
  // ---------- Price history (for tracking inflation) ----------
  // Every price you type is kept with its date, per item and package size ("identical items":
  // the same store item in the same size). Built-in estimates are never logged.
  // Two entries on the same day keep only the later one, so a typo fixed at once leaves no trace.
  const logKey = (id, size) => `${id}|${+(+size).toFixed(3)}`;
  const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  function logPrice(id, size, price, at) {
    if (!(price >= 0) || !(size > 0)) return;
    const k = logKey(id, size), L = (state.priceLog[k] = state.priceLog[k] || []);
    const last = L[L.length - 1];
    if (last && last[0] === price) return;
    if (last && sameDay(last[1], at)) { L.pop(); const prev = L[L.length - 1]; if (prev && prev[0] === price) return; }
    L.push([price, at]);
  }
  // Prices typed before the app kept a history: start each one's history with it.
  function seedPriceLog() {
    let n = 0;
    for (const it of state.catalog) for (const p of it.pkgs || [it.pkg]) {
      if (!p.priceAt || state.priceLog[logKey(it.id, p.size)]) continue;
      state.priceLog[logKey(it.id, p.size)] = [[p.price, p.priceAt]]; n++;
    }
    return n;
  }
  function mergePriceLog(other) {
    if (!other || typeof other !== 'object') return;
    for (const [k, L] of Object.entries(other)) {
      if (!Array.isArray(L)) continue;
      const have = new Map((state.priceLog[k] || []).map((e) => [e[1], e]));
      for (const e of L) if (Array.isArray(e) && typeof e[0] === 'number' && !isNaN(Date.parse(e[1]))) have.set(e[1], [e[0], e[1]]);
      state.priceLog[k] = [...have.values()].sort((a, b) => Date.parse(a[1]) - Date.parse(b[1]));
    }
  }
  const DAY_MS = 864e5;
  // Change from the first to the latest price, and the yearly rate once 4 weeks or more apart.
  function priceChange(L) {
    if (!L || L.length < 2) return null;
    const [p0, t0] = L[0], [p1, t1] = L[L.length - 1], days = (Date.parse(t1) - Date.parse(t0)) / DAY_MS;
    if (!(p0 > 0)) return null;
    return { pct: p1 / p0 - 1, from: t0, to: t1, days, yearly: days >= 28 ? Math.pow(p1 / p0, 365 / days) - 1 : null, n: L.length };
  }
  const pctText = (x, digits = 1) => `${x > 0 ? '+' : x < 0 ? '−' : '±'}${Math.abs(x * 100).toFixed(digits)}%`;
  function priceChangeHtml(item, p) {
    const c = priceChange(state.priceLog[logKey(item.id, p.size)]);
    if (!c) return '';
    const dir = c.pct > 0.0005 ? 'up' : c.pct < -0.0005 ? 'down' : 'flat';
    const arrow = dir === 'up' ? '▲' : dir === 'down' ? '▼' : '=';
    return `<button type="button" class="pchg ${dir}" data-phist="${esc(item.id)}" data-psize="${p.size}" title="${c.n} prices since ${esc(new Date(c.from).toLocaleDateString())}. Show the history">${arrow} ${pctText(c.pct)} since ${esc(fmtDay(c.from).replace(/ /g, ' '))}</button>`;
  }
  const median = (a) => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  function renderPriceTrend() {
    const el = $('#priceTrend'); if (!el) return;
    const rows = [];
    for (const [k, L] of Object.entries(state.priceLog)) {
      const c = priceChange(L); if (!c) continue;
      const [id, size] = k.split('|'); const it = itemById(id); if (!it) continue;
      const p = (it.pkgs || [it.pkg]).find((x) => logKey(id, x.size) === k);
      rows.push({ it, label: p ? p.label : `${size} ${it.base}`, ...c });
    }
    const tracked = Object.values(state.priceLog).filter((L) => L.length).length;
    if (!rows.length) {
      el.innerHTML = `<strong>Price history.</strong> Every shelf price you type here is remembered with its date, for each item and package size${tracked ? ` (${tracked} so far)` : ''}. When you type a new price for the same item, the change shows under it, and a summary of inflation shows here.`;
      return;
    }
    const yearly = rows.filter((r) => r.yearly != null);
    const first = rows.reduce((a, r) => (Date.parse(r.from) < Date.parse(a) ? r.from : a), rows[0].from);
    const up = [...rows].sort((a, b) => b.pct - a.pct).filter((r) => r.pct > 0.0005).slice(0, 3), down = [...rows].sort((a, b) => a.pct - b.pct).filter((r) => r.pct < -0.0005).slice(0, 2);
    const name = (r) => `${esc(r.it.name)} <span class="small">(${esc(r.label)})</span> ${pctText(r.pct, 0)}`;
    el.innerHTML = `<strong>Price history.</strong> ${rows.length} item${rows.length === 1 ? '' : 's'} with two or more prices, since ${esc(new Date(first).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }))}:
      median change <strong>${pctText(median(rows.map((r) => r.pct)))}</strong>${yearly.length ? `, about <strong>${pctText(median(yearly.map((r) => r.yearly)))} a year</strong> <span class="small">(median of ${yearly.length} item${yearly.length === 1 ? '' : 's'} tracked 4 weeks or more)</span>` : ''}.
      ${up.length ? `<br><span class="small">Biggest rises: ${up.map(name).join('; ')}.</span>` : ''}${down.length ? ` <span class="small">Cheaper: ${down.map(name).join('; ')}.</span>` : ''}
      <button type="button" class="link-btn" id="priceCsv">Download price history (CSV)</button>`;
  }
  function priceHistoryCsv() {
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const out = [['date', 'item', 'section', 'package', 'size', 'unit', 'price'].join(',')];
    const all = [];
    for (const [k, L] of Object.entries(state.priceLog)) {
      const [id, size] = k.split('|'); const it = itemById(id);
      const p = it && (it.pkgs || [it.pkg]).find((x) => logKey(id, x.size) === k);
      for (const [price, at] of L) all.push([at.slice(0, 10), it ? it.name : id, it ? it.cat : '', p ? p.label : '', size, it ? it.base : '', price.toFixed(2)]);
    }
    all.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
    return out.concat(all.map((r) => r.map((v, i) => (i >= 4 && i !== 5 ? v : q(v))).join(','))).join('\n');
  }
  let histKey = null;
  function openPriceHistory(id, size) {
    const it = itemById(id); if (!it) return;
    histKey = logKey(id, size);
    const p = (it.pkgs || [it.pkg]).find((x) => logKey(id, x.size) === histKey);
    $('#phTitle').textContent = `${it.name}${p ? ' · ' + p.label : ''}`;
    renderPriceHistory();
    $('#histDialog').showModal();
  }
  function renderPriceHistory() {
    const L = state.priceLog[histKey] || [], c = priceChange(L);
    let chart = '';
    if (L.length >= 2) {
      const W = 560, H = 140, pad = 28, ts = L.map((e) => Date.parse(e[1])), ps = L.map((e) => e[0]);
      const t0 = ts[0], t1 = Math.max(ts[ts.length - 1], t0 + DAY_MS), lo = Math.min(...ps) * 0.95, hi = Math.max(...ps) * 1.05 || 1;
      const X = (t) => pad + (W - 2 * pad) * (t - t0) / (t1 - t0), Y = (v) => H - pad + (pad * 2 - H) * (v - lo) / (hi - lo || 1);
      const pts = L.map((e, i) => [X(ts[i]), Y(ps[i])]);
      // A price holds until the next one, so the line steps.
      const path = pts.map(([x, y], i) => (i ? `H${x.toFixed(1)}V${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`)).join('');
      chart = `<svg class="ph-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price over time, from ${money(ps[0])} to ${money(ps[ps.length - 1])}">
        <line x1="${pad}" x2="${W - pad}" y1="${H - pad}" y2="${H - pad}" class="ax"/><path d="${path}" class="ln"/>
        ${pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/><text x="${x.toFixed(1)}" y="${(y - 9).toFixed(1)}" text-anchor="${i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle'}">${money(ps[i])}</text>`).join('')}
        <text x="${pad}" y="${H - 8}" class="dt">${esc(fmtDay(L[0][1]))}</text><text x="${W - pad}" y="${H - 8}" text-anchor="end" class="dt">${esc(fmtDay(L[L.length - 1][1]))}</text></svg>`;
    }
    $('#phSummary').innerHTML = c ? `${pctText(c.pct)} from ${money(L[0][0])} to ${money(L[L.length - 1][0])} over ${Math.max(1, Math.round(c.days))} day${Math.round(c.days) === 1 ? '' : 's'}${c.yearly != null ? `, about ${pctText(c.yearly)} a year` : ''}.` : L.length ? 'One price so far. Type the shelf price again when it changes.' : 'No prices typed yet.';
    $('#phBody').innerHTML = chart + (L.length ? `<table class="ph-table"><thead><tr><th>Date</th><th class="num">Price</th><th class="num">Change</th><th></th></tr></thead><tbody>${L.map((e, i) => `<tr><td>${esc(new Date(e[1]).toLocaleDateString())}</td><td class="num">${money(e[0])}</td><td class="num small">${i ? pctText(e[0] / L[i - 1][0] - 1) : ''}</td><td class="num"><button type="button" class="btn small ghost" data-phdel="${i}" title="Remove this entry from the history (the current price stays)" aria-label="Remove the ${esc(new Date(e[1]).toLocaleDateString())} entry">✕</button></td></tr>`).reverse().join('')}</tbody></table>` : '');
  }
  const itemById = (id) => (state.byId ? state.byId.get(id) : state.catalog.find((i) => i.id === id));
  function itemFor(ing) {
    if (ing.itemId === '__none') return null;
    if (ing.itemId) return itemById(ing.itemId) || null;
    if (ing.free) return null;
    return state.match(ing);
  }
  // ---------- In season (Texas), by the half-month you're using the app in ----------
  const SEA = window.MP_SEASONS;
  let period = SEA.periodFor(new Date());
  const isInSeason = (item) => !!item && SEA.inSeason(item.id, period);
  const seasonTag = (item) => (isInSeason(item) ? `<span class="season" title="In season in Texas in ${SEA.periodName(period).replace(/^\w/, (c) => c.toLowerCase())}">In season</span>` : '');
  function renderSeasonNow() {
    $('#seasonNow').textContent = `In-season tags are for ${SEA.periodName(period).replace(/^\w/, (c) => c.toLowerCase())} in Texas.`;
  }
  // If the app stays open across midnight into a new half-month, refresh the tags.
  setInterval(() => { const p = SEA.periodFor(new Date()); if (p !== period) { period = p; renderSeasonNow(); renderAll(); } }, 10 * 60 * 1000);

  const opts = () => ({ pantry: state.pantry, includeOptional: state.includeOptional, match: state.match });
  // Food bought without a plan, by item: the plan uses it before buying more, and the rest counts as left over.
  function boughtMap() {
    const m = {};
    for (const b of state.bought) if (itemById(b.itemId)) m[b.itemId] = (m[b.itemId] || 0) + b.amount;
    return m;
  }
  const planOpts = () => ({ ...opts(), onHand: boughtMap() });

  async function savePrefs() {
    await Promise.all([
      S.setKV('plan', state.plan),
      S.setKV('pantry', [...state.pantry]),
      S.setKV('overrides', state.overrides),
      S.setKV('custom', state.custom),
      S.setKV('checked', [...state.checked]),
      S.setKV('includeOptional', state.includeOptional),
      S.setKV('bought', state.bought),
      S.setKV('priceLog', state.priceLog),
      S.setKV('guides', state.guides),
      S.setKV('weeks', state.weeks),
    ]);
  }

  // ---------- PDF import ----------
  let pdfjsPromise = null;
  function loadPdfjs() {
    if (!pdfjsPromise) {
      pdfjsPromise = import(PDFJS_URL).then((m) => { m.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; return m; });
    }
    return pdfjsPromise;
  }

  // items: File objects, or { file, path, folder } when they come from a folder.
  // ---------- Text recognition (OCR) for scanned / image-only PDFs ----------
  // Uses Tesseract.js from cdn.jsdelivr.net. The hosted page's security rules block
  // the language data download, so OCR only runs in the downloaded app.
  const OCR = {
    script: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',
    workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',
    corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1',
    langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int',
    maxPages: 6,
  };
  const canOcr = window.self === window.top;
  // Running inside another app's window (e.g. the hosted link in the Claude app): say which
  // features are off and how to get them, and that each copy keeps its own recipes.
  if (window.self !== window.top) {
    let hidden = false;
    try { hidden = localStorage.getItem('mp-frame-note') === 'hidden'; } catch (e) { /* ignore */ }
    const note = document.getElementById('frameNote');
    if (note && !hidden) note.hidden = false;
    const close = document.getElementById('frameNoteClose');
    if (close) close.addEventListener('click', () => { note.hidden = true; try { localStorage.setItem('mp-frame-note', 'hidden'); } catch (e) { /* ignore */ } });
  }
  let ocrWorkerP = null;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('could not load the text-recognition library'));
      document.head.appendChild(s);
    });
  }
  function getOcrWorker() {
    if (!ocrWorkerP) {
      ocrWorkerP = (async () => {
        if (!window.Tesseract) await loadScript(OCR.script);
        return window.Tesseract.createWorker('eng', 1, { workerPath: OCR.workerPath, corePath: OCR.corePath, langPath: OCR.langPath });
      })();
      ocrWorkerP.catch(() => { ocrWorkerP = null; });
    }
    return ocrWorkerP;
  }
  // Render each page to an image, recognise the words, and turn them into the same
  // positioned lines the normal PDF reader produces.
  async function ocrLines(doc, onPage) {
    const worker = await getOcrWorker();
    const out = [];
    const pages = Math.min(doc.numPages, OCR.maxPages);
    for (let p = 1; p <= pages; p++) {
      onPage(p, pages);
      const page = await doc.getPage(p);
      const base = page.getViewport({ scale: 1 });
      const scale = Math.min(3, 2400 / base.width);
      const vp = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(vp.width); canvas.height = Math.round(vp.height);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      out.push(...(await recognizeCanvas(worker, canvas, scale, p)));
    }
    return out;
  }

  // OCR one canvas. `scale` converts canvas pixels to PDF points (72 per inch),
  // the units the recipe parser's layout rules expect.
  async function recognizeCanvas(worker, canvas, scale, pageNo) {
    const { data } = await worker.recognize(canvas, {}, { blocks: true, text: true });
    const H = canvas.height;
    const items = [];
    for (const block of data.blocks || []) for (const par of block.paragraphs || []) for (const line of par.lines || []) {
      const lh = line.bbox.y1 - line.bbox.y0;
      const y = (H - line.bbox.y1) / scale;
      const size = Math.max(4, (lh * 0.8) / scale);
      const words = (line.words || []).filter((w) => (w.text || '').trim());
      const texts = fixOcrFractions(words.map((w) => w.text.trim()));
      words.forEach((w, i) => {
        if (texts[i]) items.push({ str: texts[i], x: w.bbox.x0 / scale, y, w: (w.bbox.x1 - w.bbox.x0) / scale, size });
      });
    }
    return window.MP_PDF.groupItems(items, pageNo);
  }

  // Text recognition often misreads the fraction characters in recipes
  // (½ as "%", "¥", "Y2" or a bare "2"; ¼ as "Y4" or '"4'; the digit 1 as "l").
  // These rules fix the common cases in a line of recognised words.
  const UNIT_WORD = /^(cups?|c\.|tablespoons?|tbsp|tbs|teaspoons?|tsp|pounds?|lbs?|ounces?|oz|inch(es)?|cloves?|sticks?|cans?)\b/i;
  function fixOcrFractions(words) {
    const out = words.slice();
    for (let i = 0; i < out.length; i++) {
      const w = out[i];
      const next = out[i + 1] || '';
      const prevNum = i > 0 && /^\d+$/.test(out[i - 1]);
      if (/^(%|¥|Y2|V2|Va|%2|\/2|['"`]\/?2|y2|v2)$/.test(w)) out[i] = '1/2';
      else if (/^(Y4|V4|%4|\/4|['"`]4|y4|v4)$/.test(w)) out[i] = '1/4';
      else if (/^(3%|%4\/)$/.test(w)) out[i] = '3/4';
      else if (w === '2' && prevNum && UNIT_WORD.test(next)) out[i] = '1/2'; // "1 2 cups" was "1 ½ cups"
      else if (/^l$/.test(w) && (UNIT_WORD.test(next) || /^\(/.test(next))) out[i] = '1';
      else if (/^l-inch/i.test(w)) out[i] = w.replace(/^l/, '1');
    }
    return out;
  }

  // ---------- Screenshots and photos (PNG, JPG, WebP) ----------
  const IMAGE_RE = /\.(png|jpe?g|webp)$/i;
  const isImage = (f) => /^image\/(png|jpeg|webp)$/i.test(f.type || '') || IMAGE_RE.test(f.name || '');
  const isPdf = (f) => /pdf$/i.test(f.type || '') || /\.pdf$/i.test(f.name || '');
  const isJson = (f) => /json$/i.test(f.type || '') || /\.json$/i.test(f.name || '');
  const fileType = (f) => (isImage(f) ? (f.type || 'image/png') : 'application/pdf');

  async function ocrImage(blob, onStep) {
    let bmp;
    try { bmp = await createImageBitmap(blob); } catch (e) { throw new Error('this image format can\'t be opened by the browser'); }
    // Small screenshots are enlarged: text recognition needs letters roughly 20+ pixels tall.
    const up = bmp.width < 1600 ? Math.min(2.5, 2400 / bmp.width) : 1;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * up); canvas.height = Math.round(bmp.height * up);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); // transparent PNGs
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    // Dark-mode screenshots (light text on a dark background) read better inverted.
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let lum = 0, n = 0;
    for (let i = 0; i < sample.data.length; i += 4 * 97) { lum += 0.3 * sample.data[i] + 0.59 * sample.data[i + 1] + 0.11 * sample.data[i + 2]; n++; }
    if (lum / n < 110) {
      for (let i = 0; i < sample.data.length; i += 4) { sample.data[i] = 255 - sample.data[i]; sample.data[i + 1] = 255 - sample.data[i + 1]; sample.data[i + 2] = 255 - sample.data[i + 2]; }
      ctx.putImageData(sample, 0, 0);
    }
    onStep();
    const worker = await getOcrWorker();
    // Treat the image as a page 612 points (8.5 in) wide.
    return recognizeCanvas(worker, canvas, canvas.width / 612, 1);
  }

  // Read any supported file: PDFs use their text (or OCR if scanned); images always use OCR.
  async function readFile(buf, name, type, status) {
    if (!/^image\//.test(type)) return readPdf(buf, name, status);
    if (!canOcr) return { lines: [], ocr: false, why: 'screenshots need text recognition, which is blocked when the planner runs inside the Claude app or another page. To read it, open index.html from the Meal Planner zip in Vivaldi (double-click it, or drag it into a Vivaldi window).' };
    try {
      const lines = await ocrImage(new Blob([buf], { type }), () => status(`Reading ${name} with text recognition. This takes a few seconds…`));
      return { lines, ocr: true, why: lines.length ? null : 'no readable text in this image' };
    } catch (e) {
      console.error(e);
      return { lines: [], ocr: false, why: `text recognition failed (${e.message || e}). It needs an internet connection` };
    }
  }

  // Read a PDF's text: the embedded text if there is any, otherwise OCR.
  async function readPdf(buf, name, status) {
    const pdfjs = await loadPdfjs();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
    let lines = await window.MP_PDF.extractLines(doc);
    if (lines.length) return { lines, ocr: false };
    if (!canOcr) return { lines: [], ocr: false, why: 'it\'s a scanned image, and text recognition is blocked when the planner runs inside the Claude app or another page. To read it, open index.html from the Meal Planner zip in Vivaldi (double-click it, or drag it into a Vivaldi window).' };
    try {
      lines = await ocrLines(doc, (p, n) => status(`Reading ${name} as a scanned image, page ${p} of ${n}. This takes a few seconds per page…`));
    } catch (e) {
      console.error(e);
      return { lines: [], ocr: false, why: `it's a scanned image and text recognition failed (${e.message || e}). Text recognition needs an internet connection` };
    }
    return { lines, ocr: true, why: lines.length ? null : 'no readable text, even with text recognition' };
  }

  async function importFiles(items, opt = {}) {
    const status = $('#uploadStatus');
    const all = [...items].map((x) => (x instanceof File ? { file: x, path: null, folder: null } : x));
    // JSON files (recipe, guide, weeks or tag files, or a backup) chosen or dropped here are read like
    // Data > Restore backup, except that a full backup only adds missing recipes. Folder checks skip them.
    const jsons = opt.fromFolder ? [] : all.filter(({ file: f }) => isJson(f));
    const jsonMsgs = [];
    for (const [n, { file: f }] of jsons.entries()) {
      status.textContent = `Reading ${jsons.length > 1 ? `${n + 1} of ${jsons.length}: ` : ''}${f.name}…`;
      const before = $('#dataStatus').innerHTML;
      try {
        await importJsonData(JSON.parse(await f.text()), { addOnly: true });
        const msg = $('#dataStatus').innerHTML;
        jsonMsgs.push(`<strong>${esc(f.name)}:</strong> ${msg === before ? 'read.' : msg}`);
      } catch (err) { jsonMsgs.push(`<strong>${esc(f.name)}:</strong> ${err instanceof SyntaxError ? '<span class="warn">that isn’t a readable JSON file.</span>' : jsonError(err)}`); }
    }
    const jsonHtml = jsonMsgs.join('<br>');
    const pdfs = all.filter(({ file: f }) => isPdf(f) || isImage(f));
    if (jsons.length && !pdfs.length) { status.innerHTML = jsonHtml; renderAll(); return; }
    if (!pdfs.length) {
      if (opt.fromFolder) { status.textContent = `Checked ${opt.fromFolder}: no new recipes.`; renderAll(); }
      else status.textContent = 'No PDFs, screenshots (PNG, JPG, WebP) or JSON files were found there.';
      return;
    }
    try { if (pdfs.some(({ file: f }) => isPdf(f))) await loadPdfjs(); } catch (e) {
      status.innerHTML = '<span class="warn">Could not load the PDF reader. It comes from cdn.jsdelivr.net, so you need an internet connection.</span>';
      return;
    }
    let ok = 0, skipped = 0, scanned = 0; const problems = [], dupes = [];
    // A recipe saved twice under different file names: compare titles without keyword lists,
    // site names ("… - The New Baguette"), brackets and punctuation.
    const dupKey = (t) => P.fold(String(t || '').replace(/\[[^\]]*\]/g, '').replace(/\s+[-–|]\s+[^-–|]{2,40}$/, '').replace(/[()’'"“”]/g, '')).replace(/[^a-z0-9]+/g, ' ').trim();
    const known = new Map();
    for (const r of state.recipes) for (const t of [r.title, r.pdfTitle, r.filename && P.cleanFilename(r.filename)]) { const k = dupKey(t); if (k.length > 6 && !known.has(k)) known.set(k, r); }
    for (const [n, { file: f, path, folder }] of pdfs.entries()) {
      status.textContent = `Reading ${n + 1} of ${pdfs.length}: ${f.name}…`;
      const same = state.recipes.find((r) => (path && r.sourcePath === path && r.sourceFolder === folder) || (r.filename === f.name && r.size === f.size));
      if (same) {
        // Already have it. Note where it was found.
        if (path && (same.sourcePath !== path || same.sourceFolder !== folder)) {
          same.sourcePath = path; same.sourceFolder = folder;
          await S.put('recipes', same);
        }
        skipped++;
        continue;
      }
      try {
        const buf = await f.arrayBuffer();
        const read = await readFile(buf, f.name, fileType(f), (msg) => { status.textContent = `(${n + 1} of ${pdfs.length}) ${msg}`; });
        // Keep the recipe even when no text could be read, so you can type its ingredients in.
        const parsed = read.lines.length ? P.parseRecipe(read.lines, f.name, state.match) : { title: P.cleanFilename(f.name), servings: null, ingredients: [], text: '' };
        if (read.why) problems.push(`${f.name}: ${read.why}`);
        if (read.ocr) scanned++;
        const id = uid();
        const recipe = { id, filename: f.name, size: f.size, addedAt: Date.now(), title: parsed.title, pdfTitle: parsed.pdfTitle, servings: parsed.servings, ingredients: parsed.ingredients, text: parsed.text, ocr: read.ocr, author: parsed.author || null, temp: parsed.temp || null, tempHow: parsed.tempHow || 'none' };
        if (path) { recipe.sourcePath = path; recipe.sourceFolder = folder; }
        const twin = [recipe.title, recipe.pdfTitle, P.cleanFilename(f.name)].map(dupKey).map((k) => known.get(k)).find(Boolean);
        if (twin) dupes.push(`“${recipe.title}” looks like “${twin.title.replace(/\[[^\]]*\]/g, '').trim()}”, which you already have`);
        try {
          await S.put('files', { id, blob: new Blob([buf], { type: fileType(f) }) });
          state.hasFile.add(id);
        } catch (e) { problems.push(`${f.name}: added, but its original file couldn't be kept (${e.message || e.code || e}), so Show original won't work for it`); }
        await S.put('recipes', recipe);
        state.recipes.push(recipe);
        ok++;
      } catch (e) {
        console.error(e);
        problems.push(`${f.name}: ${e.message || 'could not be read'}`);
      }
    }
    const where = opt.fromFolder ? `Checked ${opt.fromFolder}: ` : '';
    status.innerHTML = esc(where) + (ok ? `added ${ok} new recipe${ok === 1 ? '' : 's'}` : 'no new recipes').replace(/^./, (c) => (where ? c : c.toUpperCase()))
      + (skipped ? ` (${skipped} already imported)` : '') + '.'
      + (scanned ? ` ${scanned} ${scanned === 1 ? 'was an image or scan' : 'were images or scans'} read with text recognition, so check ${scanned === 1 ? 'it' : 'them'} carefully.` : '')
      + (problems.length ? ` <span class="warn">${problems.map(esc).join('; ')}</span>` : '')
      + (dupes.length ? ` <span class="warn">Possible duplicate${dupes.length === 1 ? '' : 's'}: ${dupes.map(esc).join('; ')}. Delete the copy you don't want in Review.</span>` : '')
      + (ok ? ' Open a recipe to check its ingredients.' : '')
      + (jsonHtml ? '<br>' + jsonHtml : '');
    renderAll();
  }

  // ---------- Recipes folder ----------
  // Vivaldi, Chrome and Edge can remember a folder (File System Access API).
  // Other browsers, and pages shown inside another page, fall back to a one-off folder import.
  const canRememberFolder = 'showDirectoryPicker' in window && window.self === window.top;

  // ---------- Cloud backup ----------
  // Writes a full backup into a folder you choose, normally inside Google Drive, OneDrive,
  // Dropbox or iCloud Drive on this computer, whose app then uploads it to the cloud:
  //   meal-planner-backup.json        recipes (with edits and tags) and all settings
  //   originals/<title>--<id>.pdf|png  each recipe's original file
  //   snapshots/meal-planner-backup-YYYY-MM-DD.json   one per day, the last 14 kept
  // It runs 15 s after any change, when you switch away from the app, and when you open it.
  const BACKUP_FILE = 'meal-planner-backup.json';
  const KEEP_SNAPSHOTS = 14;
  const BACKUP_DELAY = 15000;
  let backupFolder = null, backupNeedsPermission = false, backupTimer = null, backupRunning = false, backupAgain = false, lastBackup = 0;
  const backupSafe = (s) => String(s || 'recipe').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'recipe';
  const fileExt = (type, filename) => {
    const m = /\.(pdf|png|jpe?g|webp)$/i.exec(filename || '');
    if (m) return m[0].toLowerCase();
    return { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp' }[type] || '.pdf';
  };
  const typeForName = (n) => ({ pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' }[(/\.([a-z]+)$/i.exec(n) || [])[1]?.toLowerCase()] || 'application/pdf');
  const ORIGINAL_RE = /--([A-Za-z0-9_]+)\.(pdf|png|jpe?g|webp)$/i;
  function backupData() {
    return { app: 'meal-planner', version: 2, exportedAt: new Date().toISOString(), recipes: state.recipes, plan: state.plan, pantry: [...state.pantry], overrides: state.overrides, custom: state.custom, checked: [...state.checked], includeOptional: state.includeOptional, bought: state.bought, priceLog: state.priceLog, guides: state.guides, weeks: state.weeks };
  }
  async function writeFileTo(dir, name, data) {
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    await w.write(data);
    await w.close();
  }
  async function backupAllowed(interactive) {
    try {
      let p = await backupFolder.queryPermission({ mode: 'readwrite' });
      if (p !== 'granted' && interactive) p = await backupFolder.requestPermission({ mode: 'readwrite' });
      return p === 'granted';
    } catch (e) { return false; }
  }
  function whenText(t) {
    if (!t) return 'not yet';
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m} min ago`;
    const d = new Date(t);
    return d.toDateString() === new Date().toDateString() ? `today at ${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : d.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  async function runBackup(interactive = false) {
    if (!backupFolder) return;
    if (backupRunning) { backupAgain = true; return; }
    backupRunning = true;
    clearTimeout(backupTimer); backupTimer = null;
    const status = $('#cbStatus');
    try {
      if (!(await backupAllowed(interactive))) { backupNeedsPermission = true; return; }
      backupNeedsPermission = false;
      if (interactive) status.textContent = 'Backing up…';
      const json = JSON.stringify(backupData(), null, 1);
      await writeFileTo(backupFolder, BACKUP_FILE, json);
      const snaps = await backupFolder.getDirectoryHandle('snapshots', { create: true });
      const day = new Date().toISOString().slice(0, 10);
      await writeFileTo(snaps, `meal-planner-backup-${day}.json`, json);
      const old = [];
      for await (const [n, h] of snaps.entries()) if (h.kind === 'file' && /^meal-planner-backup-\d{4}-\d{2}-\d{2}\.json$/.test(n)) old.push(n);
      for (const n of old.sort().reverse().slice(KEEP_SNAPSHOTS)) await snaps.removeEntry(n);
      // Original files: copy any that are new or changed (named "<title>--<id>.pdf").
      const orig = await backupFolder.getDirectoryHandle('originals', { create: true });
      const have = new Map();
      for await (const [n, h] of orig.entries()) { const m = h.kind === 'file' && ORIGINAL_RE.exec(n); if (m) have.set(m[1], { n, h }); }
      let copied = 0, withFile = 0;
      for (const r of state.recipes) {
        const f = await S.get('files', r.id);
        if (!f) continue;
        withFile++;
        const name = `${backupSafe(r.title)}--${r.id}${fileExt(f.blob.type, r.filename)}`;
        const prev = have.get(r.id);
        if (prev && prev.n === name && (await prev.h.getFile()).size === f.blob.size) continue;
        if (prev && prev.n !== name) await orig.removeEntry(prev.n); // recipe was renamed
        await writeFileTo(orig, name, f.blob);
        copied++;
      }
      lastBackup = Date.now();
      await S.setKV('lastBackup', lastBackup);
      status.textContent = interactive || copied
        ? `Backed up ${state.recipes.length} recipe${state.recipes.length === 1 ? '' : 's'} and ${withFile} original file${withFile === 1 ? '' : 's'}${copied ? ` (${copied} new or changed)` : ''} to “${backupFolder.name}”.`
        : status.textContent;
    } catch (e) {
      console.error(e);
      status.innerHTML = `<span class="warn">Couldn’t back up to “${esc(backupFolder.name)}”${e && e.message ? ` (${esc(e.message)})` : ''}. If the folder was moved, or its drive or cloud app isn’t available, click <em>Change folder</em> and choose it again.</span>`;
    } finally {
      backupRunning = false;
      renderBackupBar();
      if (backupAgain) { backupAgain = false; scheduleBackup(); }
    }
  }
  function scheduleBackup() {
    if (!backupFolder || backupNeedsPermission) return;
    clearTimeout(backupTimer);
    backupTimer = setTimeout(() => runBackup(false), BACKUP_DELAY);
  }
  // Every save schedules a backup, except the app's own bookkeeping.
  S.onWrite = (store, val) => {
    if (store === 'kv' && val && ['lastBackup', 'backupHandle', 'folderHandle', 'titlesFromFilenames'].includes(val.key)) return;
    scheduleBackup();
  };
  // Leaving the app (switching tabs or windows, closing it) backs up right away if anything is waiting.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && backupTimer) runBackup(false); });

  function renderBackupBar() {
    const info = $('#cbInfo');
    ['cbPick', 'cbNow', 'cbRestore', 'cbForget'].forEach((id) => { $('#' + id).hidden = !canRememberFolder; });
    if (!canRememberFolder) {
      info.innerHTML = '<strong>Cloud backup</strong> isn’t available inside the Claude app or another page. Open index.html from the Meal Planner zip in Vivaldi to use it. Here, use <em>Back up data</em> on Prices &amp; pantry.';
      return;
    }
    $('#cbPick').textContent = backupFolder ? 'Change folder' : 'Choose backup folder';
    $('#cbNow').hidden = !backupFolder;
    $('#cbNow').textContent = backupNeedsPermission ? 'Reconnect backup' : 'Back up now';
    $('#cbForget').hidden = !backupFolder;
    if (!backupFolder) {
      info.innerHTML = '<strong>Cloud backup:</strong> off. Choose a folder inside Google Drive, OneDrive, Dropbox or iCloud Drive on this computer. The app saves every recipe, its original file and your settings there, and that service uploads them.';
    } else if (backupNeedsPermission) {
      info.innerHTML = `<strong>Cloud backup:</strong> “${esc(backupFolder.name)}”. <span class="warn">Click <em>Reconnect backup</em> to let the app save there again.</span>`;
    } else {
      info.innerHTML = `<strong>Cloud backup:</strong> “${esc(backupFolder.name)}”, automatic. Last backup ${esc(whenText(lastBackup))}${backupRunning ? ' (backing up now…)' : ''}.`;
    }
  }
  setInterval(() => { if (backupFolder) renderBackupBar(); }, 60000); // keep "N min ago" current

  async function pickBackupFolder() {
    try {
      const h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'meal-planner-backup' });
      backupFolder = h; backupNeedsPermission = false;
      try { await S.setKV('backupHandle', h); } catch (e) { /* can't be remembered here; still back up now */ }
      await runBackup(true);
    } catch (e) {
      if (e.name !== 'AbortError') $('#cbStatus').innerHTML = `<span class="warn">Couldn’t use that folder: ${esc(e.message)}</span>`;
    }
  }

  // Bring back recipes, their original files and settings from a backup folder.
  async function restoreFromFolder(dir) {
    const status = $('#cbStatus');
    let data;
    try {
      const fh = await dir.getFileHandle(BACKUP_FILE);
      data = JSON.parse(await (await fh.getFile()).text());
      if (!Array.isArray(data.recipes)) throw new Error('it isn’t a Meal Planner backup');
    } catch (e) {
      status.innerHTML = `<span class="warn">No backup found in “${esc(dir.name)}” (${esc(e.name === 'NotFoundError' ? `there’s no ${BACKUP_FILE}` : e.message)}). Choose the folder that holds ${BACKUP_FILE}.</span>`;
      return;
    }
    status.textContent = `Restoring ${data.recipes.length} recipes…`;
    const ids = new Set(data.recipes.map((r) => r.id));
    let files = 0;
    try {
      const orig = await dir.getDirectoryHandle('originals');
      for await (const [n, h] of orig.entries()) {
        const m = h.kind === 'file' && ORIGINAL_RE.exec(n);
        if (!m || !ids.has(m[1])) continue;
        const f = await h.getFile();
        await S.put('files', { id: m[1], blob: new Blob([await f.arrayBuffer()], { type: typeForName(n) }) });
        state.hasFile.add(m[1]);
        files++;
      }
    } catch (e) { /* no originals folder: recipes and settings still come back */ }
    await S.putMany('recipes', data.recipes, (d, t) => { status.textContent = `Restoring recipes: ${d} of ${t}…`; });
    state.recipes = await S.all('recipes');
    state.plan = data.plan || []; state.pantry = new Set(data.pantry || []); state.overrides = data.overrides || {}; state.custom = data.custom || [];
    if (Array.isArray(data.checked)) state.checked = new Set(data.checked);
    if (typeof data.includeOptional === 'boolean') state.includeOptional = data.includeOptional;
    if (Array.isArray(data.bought)) state.bought = data.bought;
    mergePriceLog(data.priceLog);
    if (data.guides && typeof data.guides === 'object') state.guides = data.guides;
    if (data.weeks && Array.isArray(data.weeks.weeks)) state.weeks = cleanWeeks(data.weeks);
    await mergeChayote(true);
    await hidePrintChrome(true); await fixRecipeCards(true);
    factsCache.clear();
    rebuildCatalog(); await savePrefs(); renderAll();
    status.textContent = `Restored ${data.recipes.length} recipe${data.recipes.length === 1 ? '' : 's'}, ${files} original file${files === 1 ? '' : 's'} and your settings from “${dir.name}” (backup from ${new Date(data.exportedAt).toLocaleString()}).`;
  }
  // One-time folder import (Import a folder). There is no linked folder any more:
  // recipes and their originals are kept by the planner and backed up to the cloud folder.
  function renderFolderBar() {
    $('#folderInfo').innerHTML = '<em>Import a folder</em> adds every PDF and screenshot in a folder you pick, one time. Files already in the planner are skipped.';
  }

  // ---------- Recipes tab ----------
  function searchTokens() { return P.fold($('#search').value).split(/[^a-z0-9]+/).filter(Boolean); }
  function highlight(title, tokens) {
    if (!tokens.length) return esc(title);
    return title.split(/(\s+)/).map((w) => {
      const f = P.fold(w).replace(/[^a-z0-9]/g, '');
      const tok = tokens.find((t) => f.startsWith(t));
      if (!tok) return esc(w);
      const lead = w.match(/^[^A-Za-z0-9À-ɏ]*/)[0].length;
      return esc(w.slice(0, lead)) + '<mark>' + esc(w.slice(lead, lead + tok.length)) + '</mark>' + esc(w.slice(lead + tok.length));
    }).join('');
  }
  // ---------- Recipe facts used for sorting, grouping and filtering ----------
  const TEMP_LABEL = { hot: 'Hot', lukewarm: 'Lukewarm', cold: 'Cold' };
  const TEMP_ORDER = ['hot', 'lukewarm', 'cold', null];

  // Rough volume (in cups) of an amount of produce, so items measured in grams,
  // counts and cups can be compared. Uses the item's own cup conversion where it has one.
  function produceCups(item, amount) {
    const c = item.conv || {};
    if (c.cup) return amount / c.cup;
    if (item.base === 'ml') return amount / 236.6;
    const grams = item.base === 'g' ? amount : amount * (c.g ? 1 / c.g : 100);
    return grams / 120; // about 120 g of chopped produce per cup
  }

  // Each recipe's price and seasonality are remembered and only worked out again when that
  // recipe changes (forgetRecipe) or something they depend on changes: the price list,
  // what's at home, the optional-ingredients setting or the half-month.
  const factsCache = new Map();
  const factsKey = () => `${catalogVersion}|${[...state.pantry].sort().join(',')}|${state.includeOptional}|${period}`;
  function forgetRecipe(id) { factsCache.delete(id); }
  function cachedFacts(r) {
    const key = factsKey();
    const hit = factsCache.get(r.id);
    if (hit && hit.key === key && hit.r === r) return hit;
    const entry = { key, r, ...computeFacts(r) };
    factsCache.set(r.id, entry);
    return entry;
  }
  const recipeFacts = (r) => cachedFacts(r).facts;
  const soloList = (r) => cachedFacts(r).cost;
  function computeFacts(r) {
    const cost = PL.computeList(state.recipes, [{ recipeId: r.id, scale: 1 }], state.catalog, opts());
    let all = 0, seasonal = 0;
    const seasonalNames = new Set();
    for (const ing of r.ingredients) {
      if (ing.header || ing.removed) continue;
      const item = itemFor(ing);
      if (!item || item.cat !== 'Produce') continue;
      const conv = PL.convertToBase(ing, item, 1);
      const cups = produceCups(item, conv.amount || item.dflt || 0);
      if (!(cups > 0)) continue;
      all += cups;
      if (isInSeason(item)) { seasonal += cups; seasonalNames.add(item.name); }
    }
    return { cost, facts: {
      price: cost.total,
      perServing: r.servings ? cost.total / r.servings : null,
      season: all > 0 ? seasonal / all : null, // share of produce volume that's in season; null = no produce
      seasonalNames: [...seasonalNames],
      author: r.author || null,
      temp: r.temp || null,
    } };
  }

  const PRICE_BANDS = [[10, 'Under $10'], [20, '$10–$20'], [30, '$20–$30'], [50, '$30–$50'], [Infinity, '$50 and up']];
  const SEASON_BANDS = [[0.75, 'Mostly in season (75%+)'], [0.5, 'Half or more in season (50–75%)'], [0.25, 'Some in season (25–50%)'], [0, 'Little in season (under 25%)']];
  function groupKey(by, f) {
    if (by === 'author') return f.author || 'Unknown author';
    if (by === 'price') { const i = PRICE_BANDS.findIndex(([max]) => f.price < max); return String(i).padStart(2, '0') + PRICE_BANDS[i][1]; }
    if (by === 'season') { if (f.season == null) return '99No produce'; const i = SEASON_BANDS.findIndex(([min]) => f.season >= min); return String(i).padStart(2, '0') + SEASON_BANDS[i][1]; }
    if (by === 'temp') return String(TEMP_ORDER.indexOf(f.temp)) + (TEMP_LABEL[f.temp] || 'Not specified');
    return '';
  }
  const groupLabel = (by, key) => (by === 'author' || by === 'tag' ? key : key.replace(/^\d+/, ''));

  // Sort/group/filter choices are remembered in this browser.
  const VIEW_KEYS = ['sortBy', 'groupBy', 'fAuthor', 'fTag', 'fTemp', 'fMaxPrice', 'fSeason', 'fTitleLen'];
  // Title-length filter: "25", "<30", ">20", "<=40", ">= 12", "20-40" (also "20 to 40", "≤", "≥").
  // Counts every character in the title, spaces and punctuation included. Returns a test, or
  // null for an empty box, or false when the text can't be read.
  function titleLenTest(text) {
    const t = String(text || '').trim().replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/[–—]/g, '-');
    if (!t) return null;
    let m = t.match(/^(\d+)\s*(?:-|to)\s*(\d+)$/i);
    if (m) { const lo = Math.min(+m[1], +m[2]), hi = Math.max(+m[1], +m[2]); return (n) => n >= lo && n <= hi; }
    m = t.match(/^(<=|>=|<|>|=)?\s*(\d+)$/);
    if (!m) return false;
    const v = +m[2];
    return { '<': (n) => n < v, '>': (n) => n > v, '<=': (n) => n <= v, '>=': (n) => n >= v }[m[1]] || ((n) => n === v);
  }
  const titleLen = (r) => [...String(r.title || '')].length;
  function saveView() { try { localStorage.setItem('mp-view', JSON.stringify(Object.fromEntries(VIEW_KEYS.map((k) => [k, $('#' + k).value])))); } catch (e) { /* ignore */ } }
  function loadView() {
    try { const v = JSON.parse(localStorage.getItem('mp-view') || '{}'); for (const k of VIEW_KEYS) if (v[k] != null && k !== 'fAuthor' && k !== 'fTag') $('#' + k).value = v[k]; return v; } catch (e) { return {}; }
  }
  let savedAuthor = '', savedTag = '';
  // ---------- Tags ----------
  // Tags are free text you add in Review ("Christmas", "vegan", "American Chinese"). They're
  // searched along with titles, shown on cards, and can filter or group the recipe list.
  function allTags() {
    const seen = new Map(); // folded -> first spelling used
    for (const r of state.recipes) for (const t of r.tags || []) { const k = P.fold(t); if (!seen.has(k)) seen.set(k, t); }
    return [...seen.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
  }
  function cleanTag(t) {
    const v = String(t || '').replace(/\s+/g, ' ').replace(/^[#,\s]+|[,\s]+$/g, '').trim().slice(0, 40);
    if (!v) return '';
    const existing = allTags().find((x) => P.fold(x) === P.fold(v)); // reuse the spelling already in use
    return existing || v;
  }
  function renderTagFilter() {
    const sel = $('#fTag');
    const current = sel.value || savedTag;
    const tags = allTags();
    const untagged = state.recipes.some((r) => !(r.tags || []).length);
    sel.innerHTML = '<option value="">Any</option>' + tags.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('') + (tags.length && untagged ? '<option value="__none">No tags</option>' : '');
    sel.value = [...sel.options].some((o) => o.value === current) ? current : '';
  }

  function renderAuthorFilter() {
    const sel = $('#fAuthor');
    const current = sel.value || savedAuthor;
    const names = [...new Set(state.recipes.map((r) => r.author).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const hasUnknown = state.recipes.some((r) => !r.author);
    sel.innerHTML = '<option value="">Any</option>' + names.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join('') + (hasUnknown ? '<option value="__unknown">Unknown author</option>' : '');
    sel.value = [...sel.options].some((o) => o.value === current) ? current : '';
  }

  function recipeCard(r, f, tokens, inPlan) {
    const ings = r.ingredients.filter((i) => !i.header && !i.removed);
    const unmatched = ings.filter((i) => !itemFor(i) && i.itemId !== '__none' && !i.free).length;
    const planned = inPlan.has(r.id);
    const pct = f.season == null ? null : Math.round(f.season * 100);
    return `<article class="card ${planned ? 'inplan' : ''}">
        <h4 data-open="${r.id}">${highlight(r.title, tokens)}</h4>
        ${f.author ? `<div class="meta">${esc(f.author)}</div>` : ''}
        ${(r.tags || []).length ? `<div class="tags">${r.tags.map((t) => `<button type="button" class="tag ${tokens.some((k) => P.fold(t).split(/[^a-z0-9]+/).some((w) => w.startsWith(k))) ? 'hit' : ''}" data-tagfilter="${esc(t)}" title="Show recipes tagged ${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
        <div class="meta"><span class="price" title="Estimated cost of what you'd need to buy for this recipe alone, not counting items you have at home">${money(f.price)}</span>${f.perServing != null ? ` · ${money(f.perServing)}/serving` : ''}${r.servings ? ` · serves ${r.servings}` : ''} · ${ings.length} ingredients</div>
        <div class="meta">${f.temp ? `<span class="pill ${f.temp}" title="${r.tempHow === 'guessed' ? 'Guessed from the recipe name' : 'From the recipe text'}">${TEMP_LABEL[f.temp]}${r.tempHow === 'guessed' ? '?' : ''}</span> ` : '<span class="pill" title="The recipe doesn\'t say">Temp not specified</span> '}${pct == null ? '<span class="small">no produce</span>' : `<span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span> <span class="small" title="Share of this recipe's produce, by volume, that's in season in Texas now. In season: ${esc(f.seasonalNames.join(', ') || 'none')}">${pct}% in season</span>`}</div>
        ${unmatched || !ings.length || r.ocr ? `<div class="meta">${unmatched ? `<span class="warn">${unmatched} need a store item</span>` : ''}${!ings.length ? ' <span class="warn">no ingredients yet</span>' : r.ocr ? ' <span class="small">read from a scan, check it</span>' : ''}</div>` : ''}
        <div class="actions">
          ${planned ? `<button class="btn small" data-unplan="${r.id}">✓ In plan, remove</button>` : `<button class="btn small primary" data-plan="${r.id}">Add to plan</button>`}
          <button class="btn small" data-open="${r.id}">Review</button>
        </div>
      </article>`;
  }

  function renderRecipes() {
    const el = $('#recipeList');
    renderAuthorFilter();
    const tokens = searchTokens();
    const alsoIng = $('#searchIngredients').checked;
    const inPlan = new Set(state.plan.map((p) => p.recipeId));
    const sortBy = $('#sortBy').value, groupBy = $('#groupBy').value;
    const fAuthor = $('#fAuthor').value, fTemp = $('#fTemp').value, fSeason = +$('#fSeason').value || 0;
    renderTagFilter();
    const fTag = $('#fTag').value;
    const maxPrice = $('#fMaxPrice').value === '' ? Infinity : +$('#fMaxPrice').value;
    const lenTest = titleLenTest($('#fTitleLen').value);
    $('#fTitleLen').classList.toggle('bad', lenTest === false);
    $('#fTitleLen').setAttribute('aria-invalid', lenTest === false ? 'true' : 'false');
    $('#fTitleLenHelp').hidden = lenTest !== false;
    if (!state.recipes.length) { el.innerHTML = '<div class="empty">No recipes yet. Upload some PDFs or screenshots to get started.</div>'; $('#recipeCount').textContent = ''; return; }

    const rows = state.recipes
      .filter((r) => {
        if (!tokens.length) return true;
        const words = P.fold(r.title + ' ' + (r.tags || []).join(' ') + ' ' + (r.author || '')).split(/[^a-z0-9]+/); // titles, tags and author
        const ingWords = alsoIng ? P.fold(r.ingredients.map((i) => i.raw).join(' ')).split(/[^a-z0-9]+/) : [];
        return tokens.every((t) => words.some((w) => w.startsWith(t)) || ingWords.some((w) => w.startsWith(t)));
      })
      .filter((r) => !lenTest || lenTest(titleLen(r)))
      .map((r) => ({ r, f: recipeFacts(r) }))
      .filter(({ r }) => !fTag || (fTag === '__none' ? !(r.tags || []).length : (r.tags || []).some((t) => P.fold(t) === P.fold(fTag))))
      .filter(({ f }) => (!fAuthor || (fAuthor === '__unknown' ? !f.author : f.author === fAuthor))
        && (!fTemp || (fTemp === 'none' ? !f.temp : f.temp === fTemp))
        && f.price <= maxPrice
        && (!fSeason || (f.season != null && f.season * 100 >= fSeason)));

    const byTitle = (a, b) => a.r.title.localeCompare(b.r.title);
    const cmp = {
      title: byTitle,
      'price-asc': (a, b) => a.f.price - b.f.price || byTitle(a, b),
      'price-desc': (a, b) => b.f.price - a.f.price || byTitle(a, b),
      'serving-asc': (a, b) => (a.f.perServing ?? Infinity) - (b.f.perServing ?? Infinity) || byTitle(a, b),
      'season-desc': (a, b) => (b.f.season ?? -1) - (a.f.season ?? -1) || byTitle(a, b),
      author: (a, b) => (a.f.author ? 0 : 1) - (b.f.author ? 0 : 1) || (a.f.author || '').localeCompare(b.f.author || '') || byTitle(a, b),
      temp: (a, b) => TEMP_ORDER.indexOf(a.f.temp) - TEMP_ORDER.indexOf(b.f.temp) || byTitle(a, b),
    }[sortBy] || byTitle;
    rows.sort(cmp);

    const filtered = fTag || fAuthor || fTemp || fSeason || maxPrice !== Infinity || tokens.length || lenTest;
    $('#recipeCount').textContent = filtered ? `Showing ${rows.length} of ${state.recipes.length} recipes.` : `${rows.length} recipes. Prices are for one batch, not counting what you have at home.`;
    if (!rows.length) { el.innerHTML = `<div class="empty">No recipes match. ${filtered ? 'Try clearing a filter.' : ''}</div>`; return; }

    if (groupBy === 'none') { el.innerHTML = `<div class="cards">${rows.map(({ r, f }) => recipeCard(r, f, tokens, inPlan)).join('')}</div>`; return; }
    const groups = new Map();
    for (const row of rows) {
      const ks = groupBy === 'tag' ? ((row.r.tags || []).length ? row.r.tags : ['Untagged']) : [groupKey(groupBy, row.f)];
      for (const k of ks) { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(row); }
    }
    const lastKey = groupBy === 'author' ? 'Unknown author' : groupBy === 'tag' ? 'Untagged' : null;
    const keys = [...groups.keys()].sort((a, b) => (lastKey ? ((a === lastKey) - (b === lastKey)) : 0) || a.localeCompare(b, undefined, { sensitivity: 'base' }));
    el.innerHTML = keys.map((k) => `<h3 class="group-head">${esc(groupLabel(groupBy, k))} <span class="small">${groups.get(k).length}</span></h3>
      <div class="cards">${groups.get(k).map(({ r, f }) => recipeCard(r, f, tokens, inPlan)).join('')}</div>`).join('');
  }

  // ---------- Recipe dialog ----------
  let openId = null;
  // Store-item dropdowns start with just their current choice; the full list (~250 items) is
  // added the moment you click or Tab into one (fillSelect). Drawing every list up front was
  // the slowest part of opening Review.
  let optionsCache = { v: -1, html: '' };
  function catalogOptionsHtml() {
    if (optionsCache.v !== catalogVersion) {
      optionsCache = { v: catalogVersion, html: [...state.catalog].sort((a, b) => a.name.localeCompare(b.name)).map((i) => `<option value="${i.id}">${esc(i.name)}</option>`).join('') };
    }
    return optionsCache.html;
  }
  function fillSelect(sel) {
    if (!sel || sel.dataset.lazy !== '1') return;
    const v = sel.value;
    [...sel.options].forEach((o) => { if (!o.hasAttribute('data-keep')) o.remove(); });
    sel.insertAdjacentHTML('beforeend', catalogOptionsHtml());
    sel.value = v;
    delete sel.dataset.lazy;
  }
  ['mousedown', 'focusin', 'touchstart'].forEach((ev) => document.addEventListener(ev, (e) => { if (e.target instanceof HTMLSelectElement) fillSelect(e.target); }, { capture: true, passive: true }));
  function itemOptions(selected, auto) {
    const cur = selected && selected !== '__none' ? itemById(selected) : null;
    return `<option value="" data-keep>${auto ? `Auto: ${esc(auto.name)}` : 'Auto: (no match)'}</option>
      <option value="__none" data-keep ${selected === '__none' ? 'selected' : ''}>Not a shopping item</option>
      <option value="__new" data-keep>+ New store item…</option>
      ${cur ? `<option value="${cur.id}" selected>${esc(cur.name)}</option>` : ''}`;
  }
  function renderDialog() {
    const r = state.recipes.find((x) => x.id === openId);
    if (!r) return;
    $('#dTitle').value = r.title;
    $('#dServings').value = r.servings || '';
    $('#dAuthor').value = r.author || '';
    $('#dTemp').value = r.temp || '';
    renderDialogTags(r);
    renderMixNote(r);
    $('#dFile').textContent = r.pdfTitle && P.fold(r.pdfTitle) !== P.fold(r.title) ? `File: ${r.filename} · Heading in the file: ${r.pdfTitle}` : `File: ${r.filename}`;
    const rows = r.ingredients.map((ing, idx) => {
      if (ing.removed) return '';
      if (ing.header) return `<tr class="hdr">
        <td colspan="3" class="r-raw"><input class="raw hdr-in" data-raw="${idx}" value="${esc(ing.raw)}" aria-label="Heading"></td>
        <td class="r-opt"><span class="hdr-move"><button class="btn small ghost" data-mv="${idx}" data-dir="-1" title="Move heading up" aria-label="Move heading up">▲</button><button class="btn small ghost" data-mv="${idx}" data-dir="1" title="Move heading down" aria-label="Move heading down">▼</button><button class="btn small ghost" data-unhdr="${idx}" title="Make this an ingredient line again" aria-label="Make this an ingredient line">Line</button></span></td>
        <td class="r-rm"><button class="btn small ghost" data-rm="${idx}" title="Remove heading" aria-label="Remove heading">✕</button></td></tr>`;
      const auto = ing.free ? null : state.match(ing);
      const item = itemFor(ing);
      let amt = '';
      if (item) {
        const c = PL.convertToBase(ing, item, 1);
        amt = c.unquantified ? '<span class="small">no amount given</span>' : `${esc(PL.fmtAmount(c.amount, item))}${c.approx ? ' <span class="small" title="Estimated conversion">≈</span>' : ''}`;
      } else if (ing.itemId !== '__none' && !ing.free) amt = '<span class="warn">pick a store item</span>';
      else amt = '<span class="small">not bought</span>';
      return `<tr>
        <td class="r-raw"><input class="raw" data-raw="${idx}" value="${esc(ing.raw)}" aria-label="Ingredient line"></td>
        <td class="r-item"><select data-item="${idx}" data-lazy="1" aria-label="Store item">${itemOptions(ing.itemId, auto)}</select>${seasonTag(item)}</td>
        <td class="num r-amt">${amt}</td>
        <td class="r-opt"><label class="check" title="Optional ingredient"><input type="checkbox" data-opt="${idx}" ${ing.optional ? 'checked' : ''}> optional</label></td>
        <td class="r-rm"><button class="btn small ghost" data-tohdr="${idx}" title="Turn this line into a heading" aria-label="Turn this line into a heading">H</button><button class="btn small ghost" data-rm="${idx}" title="Remove this line" aria-label="Remove this line">✕</button></td>
      </tr>`;
    }).join('');
    $('#dIngredients').innerHTML = `<div class="table-wrap"><table class="ing-table stack-sm"><thead><tr><th>From the recipe</th><th>Store item</th><th class="num">Amount</th><th></th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="5">No ingredients found. Add them below.</td></tr>'}</tbody></table></div>`;
    restoreFocus();
  }
  // A recipe named like one of your spice mixes ("Tomato Sauce" and the Tomato sauce herb mix):
  // suggest the mix's spices and herbs it doesn't already use.
  function renderMixNote(r) {
    const box = $('#dMixNote'); if (!box || !window.MP_MIXES) return;
    const mixes = state.recipes.filter((m) => (m.tags || []).some((t) => P.fold(t) === 'spice mix'));
    const list = (xs) => xs.length > 1 ? `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}` : xs[0];
    const notes = MP_MIXES.suggestionsFor(r, mixes);
    box.hidden = !notes.length;
    box.innerHTML = notes.map((n) => `<p><span class="mix-ico" aria-hidden="true">🌿</span> Consider adding ${esc(list(n.missing))} to taste. They're in your <button type="button" class="linkish" data-open="${esc(n.mix.id)}" title="Open the mix">${esc(n.mix.title)}</button>, which this recipe's name matches, and the recipe doesn't use them yet.</p>`).join('');
  }
  async function saveOpen() {
    const r = state.recipes.find((x) => x.id === openId);
    forgetRecipe(openId);
    for (const t of Object.keys(TAB_RENDER)) staleTabs.add(t); // so closing Review redraws the tab behind it
    if (r) await S.put('recipes', r);
    renderAll(false);
  }
  function openRecipe(id) {
    if ($('#recipeDialog').open && openId && openId !== id) saveOpen(); // switching from one recipe to another (a spice mix's name)
    openId = id;
    resetPdfView();
    $('#dRegionNote').textContent = '';
    const rec = state.recipes.find((x) => x.id === id);
    $('#dNote').innerHTML = rec && !rec.ingredients.length
      ? '<span class="warn">No ingredients were read from this file.</span> Type them in below, or use <em>Show original</em> to see it.'
      : rec && rec.ocr ? 'This recipe was read from a scanned image with text recognition. Compare it with the original, since some words or numbers may be misread.' : '';
    renderDialog();
    if (!$('#recipeDialog').open) $('#recipeDialog').showModal();
    else $('#dTitle').focus();
  }

  // ---------- Themed weeks ----------
  // A weeks file ({ app: 'meal-planner', kind: 'weeks', title, weeks: [...] }) is a calendar of
  // dinners, one per day, each week themed on an anniversary that falls in it. Loading one
  // replaces the calendar you had; your plan only changes when you use a week.
  const wstr = (v, n = 300) => String(v ?? '').slice(0, n);
  const isoDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? String(v) : null;
  function cleanWeeks(data) {
    const weeks = (Array.isArray(data.weeks) ? data.weeks : []).slice(0, 104).map((w, i) => ({
      week: +w.week || i + 1, start: isoDate(w.start), end: isoDate(w.end), theme: wstr(w.theme, 120),
      anniversary: { date: isoDate(w.anniversary && w.anniversary.date), title: wstr(w.anniversary && w.anniversary.title, 160), about: wstr(w.anniversary && w.anniversary.about, 400) },
      dinners: (Array.isArray(w.dinners) ? w.dinners : []).slice(0, 14).map((d) => ({
        date: isoDate(d.date), recipeId: wstr(d.recipeId, 80), title: wstr(d.title, 300), themed: !!d.themed, light: !!d.light,
        perServing: Number.isFinite(+d.perServing) && d.perServing !== null ? +d.perServing : null, servings: +d.servings || null,
        cost: Number.isFinite(+d.cost) && d.cost !== null ? +d.cost : null,
        macros: Array.isArray(d.macros) && d.macros.length === 3 && d.macros.every((x) => Number.isFinite(+x)) ? d.macros.map(Number) : null,
        macroReliable: !!d.macroReliable, macroSource: d.macroSource === 'printed' ? 'printed' : 'estimate',
        flags: (Array.isArray(d.flags) ? d.flags : []).slice(0, 4).map((f) => wstr(f, 80)),
        vegan: ['vegan', 'swap', 'not'].includes(d.vegan) ? d.vegan : '',
        swaps: (Array.isArray(d.swaps) ? d.swaps : []).slice(0, 12).map((x) => wstr(x, 300)).filter(Boolean),
      })),
    })).filter((w) => w.start && w.dinners.length);
    return { title: wstr(data.title, 160), note: wstr(data.note, 1200), weeks };
  }
  async function loadWeeksFile(data) {
    const w = cleanWeeks(data);
    if (!w.weeks.length) { $('#dataStatus').innerHTML = '<span class="warn">That weeks file has no weeks in it.</span>'; return; }
    state.weeks = w; weekIdx = null; try { localStorage.removeItem('mp-week'); } catch (e) { /* ignore */ }
    await savePrefs();
    staleTabs.add('plan'); renderTabIfStale(activeTab());
    const have = new Set(state.recipes.map((r) => r.id));
    const missing = new Set(w.weeks.flatMap((x) => x.dinners).filter((d) => !have.has(d.recipeId)).map((d) => d.recipeId)).size;
    $('#dataStatus').innerHTML = `Loaded ${w.weeks.length} themed week${w.weeks.length === 1 ? '' : 's'}${w.title ? ` (“${esc(w.title)}”)` : ''}, ${wkDay(w.weeks[0].start)} to ${wkDay(w.weeks[w.weeks.length - 1].end || w.weeks[w.weeks.length - 1].start, true)}. See them on the Plan tab. Nothing else was changed.` +
      (missing ? ` <span class="warn">${missing} recipe${missing === 1 ? ' is' : 's are'} no longer in your library.</span>` : '');
  }
  const wkDay = (iso, year) => new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { weekday: year ? undefined : 'short', month: 'short', day: 'numeric', ...(year ? { year: 'numeric' } : {}) });
  let weekIdx = null;
  function defaultWeekIdx(W) {
    const today = new Date().toISOString().slice(0, 10);
    const i = W.findIndex((w) => (w.end || w.start) >= today);
    return i < 0 ? W.length - 1 : i;
  }
  function renderWeeks() {
    const box = $('#weeksBox');
    const W = state.weeks && state.weeks.weeks;
    box.hidden = !(W && W.length);
    if (box.hidden) return;
    if (weekIdx == null) { try { const v = localStorage.getItem('mp-week'); if (v != null && W[+v]) weekIdx = +v; } catch (e) { /* ignore */ } }
    if (weekIdx == null || weekIdx >= W.length) weekIdx = defaultWeekIdx(W);
    try { localStorage.setItem('mp-week', String(weekIdx)); } catch (e) { /* ignore */ }
    const range = (w) => `${new Date(w.start + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}–${new Date((w.end || w.start) + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
    $('#weekPick').innerHTML = W.map((w, i) => `<option value="${i}" ${i === weekIdx ? 'selected' : ''}>Week ${w.week} · ${esc(range(w))} · ${esc(w.theme)}</option>`).join('');
    $('#weekPrev').disabled = weekIdx === 0; $('#weekNext').disabled = weekIdx === W.length - 1;
    const w = W[weekIdx];
    const byId = new Map(state.recipes.map((r) => [r.id, r]));
    const planned = new Set(state.plan.map((p) => p.recipeId));
    const a = w.anniversary || {};
    let total = 0, priced = 0;
    const rows = w.dinners.map((d) => {
      const r = byId.get(d.recipeId);
      if (d.cost != null) { total += d.cost; priced++; }
      const isAnn = a.date && d.date === a.date;
      const macro = d.macros && d.macroReliable
        ? `<span class="small" title="${d.macroSource === 'printed' ? 'From the nutrition facts printed with the recipe' : 'Estimated from the ingredients'}">Protein ${d.macros[0]}% · carbs ${d.macros[1]}% · fat ${d.macros[2]}% of calories${d.macroSource === 'printed' ? '' : ' (est.)'}</span>`
        : '<span class="small">Not enough ingredient detail to estimate macros</span>';
      const flags = d.macroReliable ? d.flags.map((f) => `<span class="pill macro-flag" title="Outside the usual balance for a meal (protein 10–35%, fat 20–35%, carbs 45–65% of calories)">${esc(f)}</span>`).join(' ') : '';
      return `<li class="wk-day${isAnn ? ' ann' : ''}">
        <span class="wk-date">${esc(wkDay(d.date))}</span>
        <div class="wk-main">
          ${r ? `<span class="t" data-open="${esc(r.id)}" title="${esc(r.title)}">${esc(r.title.replace(/\s*\[[^\]]*\]?\s*$/, '').trim() || r.title)}</span>` : `<span class="t gone">${esc(d.title)}</span> <span class="small warn">no longer in your library</span>`}
          ${isAnn ? `<span class="pill ann-pill" title="${esc(a.title)}">Anniversary dinner</span>` : ''}
          ${!d.themed ? '<span class="pill" title="This recipe has no region tag, so it can go in any week">Untagged</span>' : ''}
          ${d.vegan === 'vegan' ? '<span class="pill vegan-pill" title="No animal products in the ingredients">Vegan</span>' : ''}
          ${d.vegan === 'swap' ? `<span class="pill vegan-pill" title="Vegan once you make the swaps listed below">Vegan with ${d.swaps.length > 1 ? `${d.swaps.length} swaps` : 'a swap'}</span>` : ''}
          ${d.light ? '<span class="pill" title="A lighter dish: serve it with rice, bread or another side to make a full dinner">Light: add a side</span>' : ''}
          <div class="wk-meta">${d.perServing != null ? `<span class="small">about ${money(d.perServing)} a serving</span> · ` : ''}${macro} ${flags}</div>
          ${d.vegan === 'swap' && d.swaps.length ? `<details class="wk-swaps"><summary class="small">Vegan swaps</summary><ul class="small">${d.swaps.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
        </div>
        ${r ? (planned.has(r.id) ? '<span class="small wk-in">✓ In plan</span>' : `<button class="btn small" data-plan="${esc(r.id)}" aria-label="Add ${esc(r.title)} to plan">Add</button>`) : ''}
      </li>`;
    }).join('');
    const nFlag = w.dinners.filter((d) => d.macroReliable && d.flags.length).length;
    const nVegan = w.dinners.filter((d) => d.vegan === 'vegan' || d.vegan === 'swap').length;
    const nSwap = w.dinners.filter((d) => d.vegan === 'swap').length;
    $('#weekView').innerHTML = `
      <p class="wk-ann"><strong>${esc(a.title || '')}</strong>${a.date ? ` · ${esc(wkDay(a.date))}` : ''}${a.about ? ` — ${esc(a.about)}` : ''}</p>
      <p class="small">Theme: <strong>${esc(w.theme)}</strong></p>
      <ol class="wk-days">${rows}</ol>
      <p class="small">${priced ? `About <strong>${money(total)}</strong> in ingredients for the week's dinners (what the recipes use, before rounding up to whole packages; things you have at home not taken off)${priced < w.dinners.length ? `, not counting ${w.dinners.length - priced} dinner${w.dinners.length - priced === 1 ? '' : 's'} without a price` : ''}.` : ''}
        ${nVegan ? ` ${nVegan === w.dinners.length ? 'Every dinner is' : `${nVegan} of ${w.dinners.length} dinners ${nVegan === 1 ? 'is' : 'are'}`} vegan${nSwap ? ` (${nSwap} with simple swaps; the shopping list still shows the original ingredients, so buy the swaps instead)` : ''}.` : ''}
        ${nFlag ? ` ${nFlag} dinner${nFlag === 1 ? ' is' : 's are'} flagged as unbalanced (protein, carbs or fat); pair ${nFlag === 1 ? 'it' : 'them'} with something that evens it out.` : ''}</p>
      <div class="wk-actions">
        <button type="button" class="btn small primary" id="weekUse">Make this week my plan</button>
        <button type="button" class="btn small" id="weekAdd">Add the week to my plan</button>
        <span id="weekMsg" class="small" aria-live="polite"></span>
      </div>`;
  }
  async function useWeek(replace) {
    const w = state.weeks.weeks[weekIdx];
    const have = new Set(state.recipes.map((r) => r.id));
    const ids = w.dinners.map((d) => d.recipeId).filter((id) => have.has(id));
    if (replace) state.plan = ids.map((id) => ({ recipeId: id, scale: 1 }));
    else for (const id of ids) if (!state.plan.some((p) => p.recipeId === id)) state.plan.push({ recipeId: id, scale: 1 });
    await savePrefs(); renderAll();
    const m = $('#weekMsg'); if (m) m.textContent = replace ? `Your plan is now week ${w.week}'s ${ids.length} dinners.` : `Added week ${w.week}'s dinners to your plan.`;
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('#weekUse,#weekAdd,#weekPrev,#weekNext');
    if (!b || !state.weeks) return;
    if (b.id === 'weekPrev' || b.id === 'weekNext') { weekIdx = Math.max(0, Math.min(state.weeks.weeks.length - 1, weekIdx + (b.id === 'weekNext' ? 1 : -1))); renderWeeks(); $('#' + b.id).focus(); return; }
    if (b.id === 'weekUse' && state.plan.length && b.dataset.armed !== '1') {
      b.dataset.armed = '1'; b.textContent = 'Replace your current plan? Click again';
      setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = 'Make this week my plan'; } }, 4000);
      return;
    }
    await useWeek(b.id === 'weekUse');
  });
  $('#weekPick').addEventListener('change', (e) => { weekIdx = +e.target.value; renderWeeks(); $('#weekPick').focus(); });

  // ---------- Plan tab ----------
  function renderPlan() {
    renderWeeks();
    const el = $('#planList');
    const recipeById = Object.fromEntries(state.recipes.map((r) => [r.id, r]));
    state.plan = state.plan.filter((p) => recipeById[p.recipeId]);
    if (!state.plan.length) {
      el.innerHTML = '<div class="empty">Your plan is empty. Add recipes from the Recipes tab.</div>';
      $('#planSummary').innerHTML = '';
    } else {
      el.innerHTML = state.plan.map((p) => {
        const r = recipeById[p.recipeId];
        return `<div class="plan-row">
          <span class="t" data-open="${r.id}">${esc(r.title)}</span>
          <select data-scale="${r.id}" title="Make more or less">
            ${[0.5, 1, 1.5, 2, 3].map((s) => `<option value="${s}" ${+p.scale === s ? 'selected' : ''}>${s}× ${r.servings ? `(${Math.round(r.servings * s * 10) / 10} servings)` : ''}</option>`).join('')}
          </select>
          <button class="btn small ghost" data-unplan="${r.id}" title="Remove from plan">✕</button>
        </div>`;
      }).join('');
    }
    const po = planOpts();
    const res = PL.computeList(state.recipes, state.plan, state.catalog, po);
    renderServings(recipeById);
    if (state.plan.length) {
      const nBought = res.lines.filter((l) => l.bought).length;
      $('#planSummary').innerHTML = `Estimated shopping cost: <strong>${money(res.total)}</strong> <span class="small">for ${res.lines.filter((l) => !l.have && !l.bought).length} items, not counting what you have at home${nBought ? ` or the ${nBought} you've already bought` : ''}</span>`;
    }
    const left = res.lines.filter((l) => !po.onHand[l.item.id] && l.leftover > 0 && l.leftover / l.item.pkg.size > 0.05 && l.item.sold !== 'weight')
      .sort((a, b) => b.leftoverValue * b.perish - a.leftoverValue * a.perish);
    $('#leftovers').innerHTML = left.length
      ? `<div class="chips">${left.map((l) => `<span class="chip" title="About ${money(l.leftoverValue)} worth">${esc(l.item.name)}: ${esc(PL.fmtAmount(l.leftover, l.item))}</span>`).join('')}</div>`
      : state.plan.length ? '<p class="hint">Nothing significant from the plan.</p>' : '';
    renderBought(res);

    const sug = PL.suggest(state.recipes, state.plan, state.catalog, po, 6, soloList);
    $('#suggestions').innerHTML = !state.plan.length && !state.bought.length ? '<div class="empty">Add a recipe to your plan, or add something you bought under “Left over after cooking”, and suggestions will show up here.</div>'
      : !sug.length ? `<div class="empty">None of your ${state.plan.length ? 'other ' : ''}recipes use up the leftovers.</div>`
        : sug.map((s) => `<div class="sugg">
          <h4>${esc(s.recipe.title)}</h4>
          <div class="uses">Uses up ${s.uses.slice(0, 5).map((u) => `<b>${esc(u.item.name.toLowerCase())}</b> (${esc(PL.fmtAmount(u.used, u.item))})`).join(', ')}${s.uses.length > 5 ? ` and ${s.uses.length - 5} more` : ''}.</div>
          ${(() => { const names = [...new Set(s.recipe.ingredients.filter((g) => !g.header && !g.removed).map(itemFor).filter(isInSeason).map((it) => it.name))]; return names.length ? `<div class="uses"><span class="season" style="margin-left:0">${names.length} in season</span> ${esc(names.join(', '))}</div>` : ''; })()}
          <div class="toolbar" style="margin:0">
            <span class="small">Adds ~${money(s.extraFresh)} of fresh food${s.extraPantry > 0.01 ? ` + ${money(s.extraPantry)} pantry/spices you may already have` : ''} · uses ~${money(s.uses.reduce((a, u) => a + u.value, 0))} of leftovers</span>
            <span class="spacer"></span>
            <button class="btn small" data-open="${s.recipe.id}">Review</button>
            <button class="btn small primary" data-plan="${s.recipe.id}">Add</button>
          </div>
        </div>`).join('');
  }

  // ---------- Servings against a weekly baseline ----------
  // Adds up each planned recipe's servings times its scale and compares the total with
  // 28 a week (two meals a day for two people). Recipes that don't say how many they
  // serve are counted as 4 and flagged, so the total is clearly an estimate.
  const SERVINGS_BASELINE = 28, SERVINGS_GUESS = 4;
  function renderServings(recipeById) {
    const box = $('#planServings');
    if (!state.plan.length) { box.innerHTML = ''; return; }
    let known = 0, guessed = 0, nGuess = 0;
    for (const p of state.plan) {
      const r = recipeById[p.recipeId]; if (!r) continue;
      const sc = +p.scale > 0 ? +p.scale : 1;
      if (+r.servings > 0) known += +r.servings * sc; else { guessed += SERVINGS_GUESS * sc; nGuess++; }
    }
    const total = Math.round((known + guessed) * 10) / 10, diff = Math.round((total - SERVINGS_BASELINE) * 10) / 10;
    const pct = Math.round(total / SERVINGS_BASELINE * 100);
    const verdict = Math.abs(diff) < 1 ? 'right on the baseline'
      : diff > 0 ? `${diff} more than the baseline (${pct}%)` : `${-diff} short of the baseline (${pct}%)`;
    const fill = Math.min(100, total / SERVINGS_BASELINE * 100);
    box.innerHTML = `Estimated servings: <strong>${total}</strong> <span class="small">against a baseline of ${SERVINGS_BASELINE} a week: ${verdict}</span>
      <div class="serv-meter" role="img" aria-label="${total} of ${SERVINGS_BASELINE} servings"><span class="${diff < -0.5 ? 'short' : ''}" style="width:${fill}%"></span></div>
      ${nGuess ? `<p class="hint small">${nGuess} recipe${nGuess === 1 ? " doesn't" : "s don't"} say how many ${nGuess === 1 ? 'it serves' : 'they serve'}, so ${nGuess === 1 ? "it's" : "they're"} counted as ${SERVINGS_GUESS} each. Set servings in the recipe to sharpen the estimate.</p>` : ''}`;
  }

  // ---------- Bought without a plan ----------
  // Units offered for an item: its package sizes, plus any unit that converts exactly.
  // Weights and a pint basket always make sense; counted units only when the item knows them (a bunch of kale, a head of garlic).
  const BOUGHT_UNITS = ['lb', 'oz', 'kg', 'g', 'pint', 'cup'];
  const COUNT_UNITS = ['bunch', 'head', 'ear', 'stalk', 'clove', 'sprig', 'piece', 'block', 'can', 'jar', 'bag', 'box', 'carton'];
  function boughtUnits(item) {
    const out = [];
    const conv = item.conv || {};
    const pkgs = item.pkgs && item.pkgs.length ? item.pkgs : [item.pkg];
    pkgs.forEach((p, i) => { if (item.sold !== 'weight') out.push({ key: `pkg:${i}`, label: p.label, size: p.size, pkg: true }); });
    if (item.base === 'each' && !out.some((u) => u.size === 1)) out.push({ key: 'each', label: item.unitLabel || 'each', size: 1 });
    const seen = new Set(out.flatMap((u) => [u.label.toLowerCase(), u.label.toLowerCase().split(/[\s(]/)[0]]));
    for (const u of BOUGHT_UNITS.concat(COUNT_UNITS.filter((c) => conv[c] != null))) {
      if (seen.has(u)) continue;
      if (item.base === 'each' && conv[u] === 1) continue; // same as the item's own unit
      const r = PL.convertAmount({ qty: 1, unit: u }, item, true);
      if (!r || !(r.amount > 0)) continue;
      seen.add(u);
      out.push({ key: u, label: u, size: r.amount });
    }
    return out;
  }
  // "2 lb (≈ 6)", "2 × bunch (~8 oz)", "3 each"
  function boughtText(b, item) {
    if (!b.unit) return PL.fmtAmount(b.amount, item);
    const own = b.pkg && !/^each\b/i.test(b.unit) ? `${b.qty} × ${b.unit}` : `${b.qty} ${b.unit}`;
    const conv = PL.fmtAmount(b.amount, item);
    return b.pkg || /^each\b/.test(b.unit) || b.unit === item.unitLabel || conv.replace(/\s+/g, '') === own.replace(/\s+/g, '') ? own : `${own} (≈ ${conv})`;
  }
  function findItemByName(text) {
    const t = P.fold(String(text || '').trim());
    if (!t) return null;
    return state.catalog.find((i) => P.fold(i.name) === t)
      || state.catalog.find((i) => (i.aliases || []).some((a) => P.fold(a) === t))
      || null;
  }
  let boughtListVersion = -1;
  function fillBoughtItems() {
    if (boughtListVersion === catalogVersion) return;
    boughtListVersion = catalogVersion;
    // In-season produce first, then the rest of the fresh food, then everything else.
    const rank = (i) => (isInSeason(i) ? 0 : PL.perishOf(i) >= 0.5 ? 1 : 2);
    $('#boughtItems').innerHTML = [...state.catalog].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
      .map((i) => `<option value="${esc(i.name)}">${isInSeason(i) ? 'In season' : esc(i.cat)}</option>`).join('');
  }
  function syncBoughtUnits() {
    const item = findItemByName($('#boughtItem').value);
    const sel = $('#boughtUnit');
    if (!item) { sel.innerHTML = '<option value="">unit</option>'; sel.disabled = true; return null; }
    const units = boughtUnits(item);
    const prev = sel.value;
    sel.innerHTML = units.map((u) => `<option value="${esc(u.key)}">${esc(u.label)}</option>`).join('');
    sel.disabled = false;
    if (units.some((u) => u.key === prev)) sel.value = prev;
    else if (item.sold === 'weight' && units.some((u) => u.key === 'lb')) sel.value = 'lb';
    return item;
  }
  function renderBought(res) {
    fillBoughtItems();
    const el = $('#boughtList');
    if (!state.bought.length) { el.innerHTML = ''; return; }
    const lineFor = Object.fromEntries(res.lines.map((l) => [l.item.id, l]));
    const onHand = boughtMap();
    const shown = new Set();
    const chips = [];
    for (const b of state.bought) {
      const item = itemById(b.itemId);
      if (!item) continue;
      const l = lineFor[item.id];
      // Several entries for one item share one remaining amount; show it on the first.
      const rem = shown.has(item.id) ? null : l ? l.leftover : onHand[item.id];
      shown.add(item.id);
      const remText = rem == null ? '' : l ? (rem > 1e-9 ? ` · ${esc(PL.fmtAmount(rem, item))} left after the plan` : ' · all used by the plan') : '';
      chips.push(`<span class="chip bought" title="Bought without a plan${b.addedAt ? ` on ${esc(new Date(b.addedAt).toLocaleDateString())}` : ''}">${esc(item.name)}: ${esc(boughtText(b, item))}${remText}${seasonTag(item)}<button type="button" class="chip-x" data-unbuy="${esc(b.id)}" aria-label="Remove ${esc(item.name)}" title="Remove">✕</button></span>`);
    }
    el.innerHTML = `<div class="bought-head small">Bought without a plan${state.bought.length > 1 ? ' · <button type="button" class="link-btn" data-unbuy="*">Clear all</button>' : ''}</div><div class="chips">${chips.join('')}</div>`;
  }
  $('#boughtItem').addEventListener('input', () => { syncBoughtUnits(); $('#boughtNote').textContent = ''; });
  $('#boughtItem').addEventListener('focus', fillBoughtItems);
  $('#boughtForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = $('#boughtNote');
    const item = syncBoughtUnits();
    if (!item) { note.textContent = $('#boughtItem').value.trim() ? 'Pick a store item from the list (add new ones under Prices & pantry).' : 'Type what you bought, e.g. kale.'; return; }
    const qty = parseFloat($('#boughtQty').value);
    if (!(qty > 0)) { note.textContent = 'Enter how much you bought.'; return; }
    const unit = boughtUnits(item).find((u) => u.key === $('#boughtUnit').value) || boughtUnits(item)[0];
    if (!unit) { note.textContent = `Can't measure ${item.name.toLowerCase()} yet.`; return; }
    state.bought.push({ id: uid(), itemId: item.id, amount: qty * unit.size, qty, unit: unit.label, pkg: !!unit.pkg, addedAt: new Date().toISOString() });
    await savePrefs();
    note.textContent = `Added ${boughtText(state.bought[state.bought.length - 1], item)} ${item.name.toLowerCase()}. See “Use up your leftovers” for what to make.`;
    $('#boughtItem').value = ''; $('#boughtQty').value = '1'; syncBoughtUnits();
    renderPlan(); renderList();
    $('#boughtItem').focus();
  });
  $('#boughtList').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-unbuy]');
    if (!b) return;
    const id = b.dataset.unbuy;
    if (id === '*' && !confirm('Remove everything you bought without a plan?')) return;
    state.bought = id === '*' ? [] : state.bought.filter((x) => x.id !== id);
    await savePrefs();
    renderPlan(); renderList();
  });

  // ---------- Ingredient guides (choose / store / prep / serve) ----------
  const GL = window.MP_GUIDE_LIB;
  function guideFor(id) {
    if (Object.prototype.hasOwnProperty.call(state.guides, id)) return GL.isEmpty(state.guides[id]) ? null : state.guides[id];
    return builtInGuide(id);
  }
  // A built-in guide belongs to the item with its id, or to any item whose name or words it lists
  // (so a guide for chayote also shows on a Chayote item you added yourself).
  function builtInGuide(id) {
    const all = window.MP_GUIDES || {};
    let g = all[id];
    if (!g) {
      const it = itemById(id);
      if (it) {
        const words = new Set([it.name].concat(it.aliases || []).map(P.fold));
        const key = Object.keys(all).find((k) => !itemById(k) && (all[k].names || [k]).some((n) => words.has(P.fold(n))));
        g = key ? all[key] : null;
      }
    }
    return GL.isEmpty(g) ? null : g;
  }
  const guideBtn = (i) => (guideFor(i.id)
    ? `<div><button type="button" class="link-btn small guide-has" data-guide="${i.id}" title="How to choose, store, prep and serve it">📖 Guide</button></div>`
    : `<div><button type="button" class="link-btn small guide-add" data-guide="${i.id}" title="Add notes on choosing, storing and prepping it">+ Guide</button></div>`);
  let guideId = null;
  function openGuide(id) {
    const item = itemById(id);
    if (!item) return;
    guideId = id;
    $('#gTitle').textContent = `${item.name}: guide`;
    const g = guideFor(id);
    if (g) showGuideView(g); else showGuideForm(null);
    $('#guideDialog').showModal();
  }
  function showGuideView(g) {
    $('#gView').hidden = false; $('#gForm').hidden = true;
    $('#gBody').innerHTML = GL.toHtml(g, esc);
    const mine = Object.prototype.hasOwnProperty.call(state.guides, guideId);
    const src = [g.source ? `Source: ${esc(g.source)}` : '', mine && g.updatedAt ? `Last edited ${esc(fmtDay(g.updatedAt))}` : '', !mine ? 'Built-in guide' : ''].filter(Boolean).join(' · ');
    $('#gSource').innerHTML = src;
    $('#gCopy').textContent = 'Copy as text';
  }
  const kindOptions = (sel) => GL.KINDS.map((k) => `<option value="${k.key}" ${k.key === sel ? 'selected' : ''}>${k.name}</option>`).join('');
  function sectionRow(s) {
    return `<div class="g-sec">
      <div class="g-sec-head">
        <label>Kind <select data-g="kind">${kindOptions(s.kind || 'select')}</select></label>
        <label class="g-label">Sub-heading (optional) <input data-g="label" value="${esc(s.label || '')}" placeholder="e.g. Young chayotes"></label>
        <span class="g-move">
          <button type="button" class="btn small ghost" data-gmove="-1" aria-label="Move up" title="Move up">↑</button>
          <button type="button" class="btn small ghost" data-gmove="1" aria-label="Move down" title="Move down">↓</button>
          <button type="button" class="btn small ghost" data-gdel aria-label="Remove section" title="Remove section">✕</button>
        </span>
      </div>
      <textarea data-g="text" rows="4">${esc(s.text || '')}</textarea>
    </div>`;
  }
  function showGuideForm(g) {
    $('#gView').hidden = true; $('#gForm').hidden = false;
    const secs = g && g.sections && g.sections.length ? g.sections : GL.KINDS.slice(0, 4).map((k) => ({ kind: k.key, label: '', text: '' }));
    $('#gSections').innerHTML = secs.map(sectionRow).join('');
    $('#gSourceIn').value = (g && g.source) || '';
    $('#gPasteText').value = '';
    $('#gMsg').textContent = '';
    const mine = Object.prototype.hasOwnProperty.call(state.guides, guideId) && state.guides[guideId];
    $('#gRevert').hidden = !(mine && builtInGuide(guideId));
    $('#gDelete').hidden = !guideFor(guideId);
    $('#gCancel').textContent = guideFor(guideId) ? 'Cancel' : 'Close';
  }
  const formSections = () => [...$('#gSections').querySelectorAll('.g-sec')].map((r) => ({
    kind: r.querySelector('[data-g=kind]').value,
    label: r.querySelector('[data-g=label]').value.trim(),
    text: r.querySelector('[data-g=text]').value.replace(/\s+$/, '').replace(/^\s+/, ''),
  }));
  async function saveGuides(msg) {
    await savePrefs();
    staleTabs.add('list'); staleTabs.add('prices');
    if (activeTab() === 'prices' && !$('#guideOnly').checked) { staleTabs.delete('prices'); updatePriceRows(guideId); } else renderTabIfStale(activeTab());
    if (msg) $('#dataStatus').textContent = msg;
  }
  $('#gEdit').addEventListener('click', () => showGuideForm(guideFor(guideId)));
  $('#gClose').addEventListener('click', () => $('#guideDialog').close());
  $('#gCancel').addEventListener('click', () => { const g = guideFor(guideId); if (g) showGuideView(g); else $('#guideDialog').close(); });
  $('#gCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(GL.toText(guideFor(guideId), itemById(guideId).name)); $('#gCopy').textContent = 'Copied ✓'; } catch (e) { $('#gCopy').textContent = 'Copy failed'; }
  });
  $('#gAddSection').addEventListener('click', () => {
    const last = formSections().pop();
    $('#gSections').insertAdjacentHTML('beforeend', sectionRow({ kind: last ? last.kind : 'select' }));
    $('#gSections .g-sec:last-child textarea').focus();
  });
  $('#gSections').addEventListener('click', (e) => {
    const row = e.target.closest('.g-sec');
    if (!row) return;
    if (e.target.closest('[data-gdel]')) { row.remove(); return; }
    const mv = e.target.closest('[data-gmove]');
    if (mv) {
      if (+mv.dataset.gmove < 0 && row.previousElementSibling) row.previousElementSibling.before(row);
      if (+mv.dataset.gmove > 0 && row.nextElementSibling) row.nextElementSibling.after(row);
      mv.focus();
    }
  });
  $('#gSplit').addEventListener('click', () => {
    const parts = GL.splitText($('#gPasteText').value);
    if (!parts.length) { $('#gMsg').textContent = 'Nothing to split: paste some text first.'; return; }
    // Replace the blank starter boxes rather than adding below them.
    [...$('#gSections').querySelectorAll('.g-sec')].forEach((r) => { if (!r.querySelector('[data-g=text]').value.trim() && !r.querySelector('[data-g=label]').value.trim()) r.remove(); });
    $('#gSections').insertAdjacentHTML('beforeend', parts.map(sectionRow).join(''));
    $('#gPasteText').value = '';
    $('#gForm .g-paste').open = false;
    $('#gMsg').textContent = `Added ${parts.length} section${parts.length === 1 ? '' : 's'}: ${parts.map((p) => GL.KIND_NAME[p.kind] + (p.label ? ` (${p.label})` : '')).join(', ')}. Check the kinds, then save.`;
  });
  $('#gForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const sections = formSections().filter((x) => x.text);
    if (!sections.length) { $('#gMsg').textContent = 'Write something in at least one section, or close to leave it without a guide.'; return; }
    const g = { sections, source: $('#gSourceIn').value.trim() || undefined, updatedAt: new Date().toISOString() };
    state.guides[guideId] = g;
    await saveGuides();
    showGuideView(g);
  });
  $('#gDelete').addEventListener('click', async () => {
    const name = itemById(guideId).name;
    if (!confirm(`Delete the guide for ${name}?`)) return;
    if (builtInGuide(guideId)) state.guides[guideId] = null; else delete state.guides[guideId];
    await saveGuides(`Deleted the guide for ${name}.`);
    $('#guideDialog').close();
  });
  $('#gRevert').addEventListener('click', async () => {
    if (!confirm('Throw away your changes and go back to the built-in guide?')) return;
    delete state.guides[guideId];
    await saveGuides();
    showGuideView(guideFor(guideId));
  });
  $('#guideOnly').addEventListener('change', () => renderPrices());
  $('#guideDialog').addEventListener('close', () => { $('#gForm').hidden = true; });

  // ---------- Shopping list ----------
  function buyLabel(l) {
    if (l.have) return '<span class="ok">have at home</span>';
    if (l.bought) return `<span class="ok">already bought</span> <span class="small">(${esc(PL.fmtAmount(l.onHand, l.item))})</span>`;
    const extra = l.onHand > 0 ? ` <span class="small">+ ${esc(PL.fmtAmount(l.onHand, l.item))} already bought</span>` : '';
    if (l.item.sold === 'weight') return `${esc(PL.fmtAmount(l.buyUnits, l.item))} <span class="small">(${esc(l.item.pkg.label)})</span>${extra}`;
    return esc(partsText(l)) + extra;
  }
  const partsText = (l) => (l.parts && l.parts.length ? l.parts : [{ n: l.packages, pkg: l.item.pkg }]).map((p) => `${p.n} × ${p.pkg.label}`).join(' + ');
  function renderList() {
    const el = $('#shoppingList');
    if (!state.plan.length) { el.innerHTML = '<div class="empty">Add recipes to your plan to build a shopping list.</div>'; return; }
    const res = PL.computeList(state.recipes, state.plan, state.catalog, planOpts());
    const groups = {};
    for (const l of res.lines) { const g = l.have ? 'Already at home' : l.bought ? 'Already bought' : l.item.cat; (groups[g] = groups[g] || []).push(l); }
    const order = SECTION_ORDER.concat(['Already bought', 'Already at home']);
    let html = `<div class="list-total"><span>Estimated total: <strong>${money(res.total)}</strong></span></div>`;
    for (const sec of order.filter((s) => groups[s])) {
      html += `<div class="section"><h3>${esc(sec)}</h3><div class="table-wrap"><table class="list-table stack-sm"><thead><tr><th style="width:2em"></th><th>Item</th><th class="hide-sm">Recipes need</th><th>Buy</th><th class="num">Est.</th><th class="num hide-sm">Left over</th><th></th></tr></thead><tbody>`;
      for (const l of groups[sec]) {
        const done = state.checked.has(l.item.id);
        const uses = l.uses.map((u) => `${u.recipe}: ${u.raw}`).join('\n');
        html += `<tr class="${done ? 'done' : ''}">
          <td class="c-check"><input type="checkbox" data-got="${l.item.id}" ${done ? 'checked' : ''} aria-label="Got it"></td>
          <td class="c-item"><span class="iname" title="${esc(uses)}">${esc(l.item.name)}</span>${seasonTag(l.item)}${guideFor(l.item.id) ? ` <button type="button" class="link-btn small" data-guide="${l.item.id}" title="How to choose, store and prep ${esc(l.item.name.toLowerCase())}">Guide</button>` : ''}${l.item.note ? `<div class="small warn">${esc(l.item.note)}</div>` : ''}<div class="small src-links">${[...new Map(l.uses.map((u) => [u.recipeId, u.recipe])).entries()].map(([rid, title]) => `<button type="button" class="link-btn" data-orig="${rid}" data-orig-item="${l.item.id}" title="Open the original ${esc(title)} file to see how ${esc(l.item.name.toLowerCase())} is used">${esc(title)} <span aria-hidden="true">↗</span></button>`).join(' · ')}</div></td>
          <td class="hide-sm">${l.unquantified && !l.amount ? '<span class="small">some</span>' : esc(PL.fmtAmount(l.amount, l.item))}${l.approx ? ' <span class="small" title="Includes an estimated conversion">≈</span>' : ''}</td>
          <td class="c-buy">${buyLabel(l)}</td>
          <td class="num c-est">${l.have || l.bought ? '' : money(l.cost)}</td>
          <td class="num hide-sm">${l.leftover > 0 && l.item.sold !== 'weight' ? esc(PL.fmtAmount(l.leftover, l.item)) : ''}</td>
          <td class="num c-act"><a class="heb small" href="${esc(hebLink(l.item, l.parts && l.parts[0] && l.parts[0].pkg))}" target="_blank" rel="noopener">H-E-B ↗</a><br>
            <button class="btn small ghost" data-have="${l.item.id}">${l.have ? 'Need it' : 'Have it'}</button></td>
        </tr>`;
      }
      html += '</tbody></table></div></div>';
    }
    if (res.unmatched.length) {
      html += `<div class="section"><h3>Not priced: pick a store item for these</h3><ul>${res.unmatched.map((u) => `<li>${esc(u.raw)} <span class="small">(${esc(u.recipe)})</span></li>`).join('')}</ul></div>`;
    }
    el.innerHTML = html;
  }
  function listAsText() {
    const res = PL.computeList(state.recipes, state.plan, state.catalog, planOpts());
    const lines = [`Shopping list (est. ${money(res.total)} at H-E-B)`];
    let sec = null;
    for (const l of res.lines.filter((x) => !x.have && !x.bought)) {
      if (l.item.cat !== sec) { sec = l.item.cat; lines.push('', sec.toUpperCase()); }
      const buy = l.item.sold === 'weight' ? PL.fmtAmount(l.buyUnits, l.item) : partsText(l);
      lines.push(`[ ] ${l.item.name} (${buy}), ~${money(l.cost)}`);
    }
    for (const u of res.unmatched) lines.push(`[ ] ${u.raw} (unpriced)`);
    return lines.join('\n');
  }

  // ---------- Prices & pantry ----------
  // Click a column heading to sort by it; click again to reverse. Remembered in this browser.
  let priceSort = { key: 'section', dir: 1 };
  try { const v = JSON.parse(localStorage.getItem('mp-price-sort') || 'null'); if (v && v.key) priceSort = v; } catch (e) { /* ignore */ }
  const PRICE_COLS = [['have', 'Have'], ['item', 'Item'], ['section', 'Section', 'hide-sm'], ['package', 'Package'], ['price', 'Price', 'num']];
  function priceCompare(key) {
    const byName = (a, b) => a.name.localeCompare(b.name);
    const sec = (i) => { const k = SECTION_ORDER.indexOf(i.cat); return k < 0 ? 99 : k; };
    return {
      have: (a, b) => (state.pantry.has(b.id) - state.pantry.has(a.id)) || sec(a) - sec(b) || byName(a, b),
      item: byName,
      section: (a, b) => sec(a) - sec(b) || byName(a, b),
      // Package size: weights and volumes (grams ≈ millilitres) smallest first, then counted items.
      package: (a, b) => ((a.base === 'each') - (b.base === 'each')) || a.pkg.size - b.pkg.size || byName(a, b),
      price: (a, b) => a.pkg.price - b.pkg.price || byName(a, b),
    }[key] || ((a, b) => sec(a) - sec(b) || byName(a, b));
  }
  function priceHeader() {
    return PRICE_COLS.map(([key, label, cls]) => {
      const on = priceSort.key === key;
      const aria = on ? ` aria-sort="${priceSort.dir > 0 ? 'ascending' : 'descending'}"` : '';
      const arrow = on ? (priceSort.dir > 0 ? '▲' : '▼') : '↕';
      return `<th class="${cls || ''}"${aria}><button type="button" class="th-sort" data-psort="${key}" title="Sort by ${label.toLowerCase()}">${label} <span class="arrow" aria-hidden="true">${arrow}</span></button></th>`;
    }).join('') + '<th></th>';
  }

  function renderPrices() {
    renderPriceTrend();
    const q = P.fold($('#priceSearch').value);
    const onlyPantry = $('#pantryOnly').checked;
    const onlySeason = $('#seasonOnly').checked;
    const onlyGuide = $('#guideOnly').checked;
    const items = state.catalog
      .filter((i) => (!q || P.fold(i.name + ' ' + (i.aliases || []).join(' ')).includes(q)) && (!onlyPantry || state.pantry.has(i.id)) && (!onlySeason || isInSeason(i)) && (!onlyGuide || guideFor(i.id)))
      .sort((a, b) => priceSort.dir * priceCompare(priceSort.key)(a, b));
    $('#priceCount').textContent = items.length === state.catalog.length ? `(${items.length})` : `(${items.length} of ${state.catalog.length} shown)`;
    $('#priceTable').innerHTML = `<div class="table-wrap"><table class="price-table stack-sm"><thead><tr>${priceHeader()}</tr></thead><tbody>
      ${items.slice(0, PRICE_FIRST).map((i) => priceRowsHtml(i)).join('')}</tbody></table></div>`;
    // The first rows (a screenful and more) are drawn now; the rest follow in small batches
    // right after, so the table appears and responds sooner.
    const token = ++priceRenderToken;
    const tbody = $('#priceTable tbody');
    let next = PRICE_FIRST;
    const more = () => {
      if (token !== priceRenderToken) return; // a newer redraw started
      if (next >= items.length) { restoreFocus(); return; }
      tbody.insertAdjacentHTML('beforeend', items.slice(next, next + PRICE_BATCH).map((i) => priceRowsHtml(i)).join(''));
      next += PRICE_BATCH;
      restoreFocus(true);
      setTimeout(more, 0);
    };
    restoreFocus(true);
    if (next < items.length) setTimeout(more, 0); else restoreFocus();
  }
  const PRICE_FIRST = 60, PRICE_BATCH = 60;
  let priceRenderToken = 0;
  function priceRowsHtml(i) {
        const custom = state.custom.some((c) => c.id === i.id);
        const edited = !!state.overrides[i.id];
        const sizes = i.pkgs || [i.pkg];
        // One row per package size; the item's name and controls sit on the first row.
        return sizes.map((p, k) => `<tr class="${k ? 'size-row' : ''}" data-row-item="${i.id}">
          <td class="p-have">${k ? '' : `<input type="checkbox" data-pantry="${i.id}" ${state.pantry.has(i.id) ? 'checked' : ''} aria-label="I have this at home">`}</td>
          <td class="p-item">${k ? '<span class="small">another size</span>' : `<span class="iname">${esc(i.name)}</span>${seasonTag(i)}${i.note ? `<div class="small warn">${esc(i.note)}</div>` : ''}${i.sold === 'weight' ? '<div class="small">sold by weight</div>' : ''}${sizes.length > 1 ? `<div class="small">${sizes.length} sizes: the list buys the cheapest mix</div>` : ''}${guideBtn(i)}`}</td>
          <td class="hide-sm small">${k ? '' : esc(i.cat)}</td>
          <td class="p-pkg"><input class="label-input" data-label="${i.id}" data-size="${k}" value="${esc(p.label)}" aria-label="Package description"></td>
          <td class="num p-price">$<input class="price-input" type="number" step="0.01" min="0" data-price="${i.id}" data-size="${k}" value="${p.price.toFixed(2)}" aria-label="Price">${priceSourceHtml(i, p)}${priceChangeHtml(i, p)}</td>
          <td class="num p-act"><a class="heb small" href="${esc(hebLink(i, p))}" target="_blank" rel="noopener">H-E-B ↗</a>
            ${!k ? `<button class="btn small" data-edititem="${i.id}" title="Edit name, matching words, sizes and more">Edit</button>` : ''}
            ${!k && edited && !custom ? `<button class="btn small ghost" data-reset="${i.id}" title="Undo all your changes to this item">reset</button>` : ''}
            ${!k && custom ? `<button class="btn small ghost" data-delitem="${i.id}" title="Delete item">delete</button>` : ''}</td>
        </tr>`).join('');
  }
  // Redraw just one item's rows (after editing its price or package label).
  function updatePriceRows(id) {
    const rows = [...document.querySelectorAll(`#priceTable tr[data-row-item="${cssId(id)}"]`)];
    const it = itemById(id);
    if (!rows.length || !it) return renderPrices();
    const tmp = document.createElement('tbody');
    tmp.innerHTML = priceRowsHtml(it);
    rows[0].before(...tmp.children);
    rows.forEach((r) => r.remove());
    restoreFocus();
  }

  // ---------- Ingredients that still need a store item ----------
  // A line needs one when nothing in the price list matched it and you haven't marked it
  // "Not a shopping item" (water and the like are skipped automatically).
  const needsKey = (ing) => P.fold(ing.name || ing.raw || '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() || P.fold(ing.raw || '');
  function needsGroups() {
    const inPlan = new Set(state.plan.map((p) => p.recipeId));
    const planOnly = $('#needsPlanOnly') && $('#needsPlanOnly').checked;
    const groups = new Map();
    for (const r of state.recipes) {
      if (planOnly && !inPlan.has(r.id)) continue;
      r.ingredients.forEach((ing, idx) => {
        if (ing.header || ing.removed || ing.free || ing.itemId === '__none' || itemFor(ing)) return;
        const key = needsKey(ing);
        if (!groups.has(key)) groups.set(key, { key, name: (ing.name || ing.raw || '').trim(), lines: [] });
        groups.get(key).lines.push({ recipe: r, idx, raw: ing.raw });
      });
    }
    return [...groups.values()].sort((a, b) => b.lines.length - a.lines.length || a.name.localeCompare(b.name));
  }
  // Sort: 'count' = most recipe lines first (default), 'name' = alphabetical by ingredient.
  let needsSort = { key: 'count', dir: 1 };
  try { const v = JSON.parse(localStorage.getItem('mp-needs-sort') || 'null'); if (v && v.key) needsSort = v; } catch (e) { /* ignore */ }
  function sortNeeds(groups) {
    const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true });
    const cmp = needsSort.key === 'name' ? byName : (a, b) => b.lines.length - a.lines.length || byName(a, b);
    return [...groups].sort((a, b) => needsSort.dir * cmp(a, b));
  }
  function needsHead(key, label) {
    const on = needsSort.key === key;
    const arrow = on ? (needsSort.dir > 0 ? '▲' : '▼') : '↕';
    const aria = on ? ` aria-sort="${needsSort.dir > 0 ? 'ascending' : 'descending'}"` : '';
    const title = key === 'name' ? 'Sort alphabetically (click again to reverse)' : 'Sort by how many recipe lines use it';
    return `<th${aria}><button type="button" class="th-sort" data-nsort="${key}" title="${title}">${label} <span class="arrow" aria-hidden="true">${arrow}</span></button></th>`;
  }
  function renderNeeds() {
    const all = needsGroups();
    $('#needsCount').textContent = all.length;
    const q = P.fold($('#needsSearch').value);
    const groups = sortNeeds(q ? all.filter((g) => P.fold(g.name + ' ' + g.lines.map((l) => l.raw + ' ' + l.recipe.title).join(' ')).includes(q)) : all);
    const el = $('#needsList');
    if (!all.length) { el.innerHTML = `<div class="empty">${state.recipes.length ? 'Every ingredient has a store item.' : 'No recipes yet.'}</div>`; return; }
    if (!groups.length) { el.innerHTML = '<div class="empty">Nothing matches that filter.</div>'; return; }
    el.innerHTML = `<p class="hint">${groups.length} ingredient${groups.length === 1 ? '' : 's'}, ${groups.reduce((t, g) => t + g.lines.length, 0)} recipe line${groups.reduce((t, g) => t + g.lines.length, 0) === 1 ? '' : 's'}.</p>
      <div class="table-wrap"><table class="needs-table stack-sm"><colgroup><col class="c-ing"><col class="c-where"><col class="c-fix"></colgroup><thead><tr>${needsHead('name', 'Ingredient')}${needsHead('count', 'Where it’s used')}<th>Fix</th></tr></thead><tbody>
      ${groups.map((g) => `<tr>
        <td class="n-ing"><span class="iname">${esc(g.name)}</span>${g.lines.length > 1 ? ` <span class="badge">${g.lines.length}</span>` : ''}${/[a-z]{2}/i.test(g.name) ? '' : '<div class="small warn">Looks like a misread number or symbol, not an ingredient</div>'}</td>
        <td class="n-where"><ul class="needs-lines">${g.lines.map((l) => `<li><button type="button" data-open="${l.recipe.id}" title="Review this recipe">${esc(l.recipe.title)}</button>: ${esc(l.raw)}</li>`).join('')}</ul></td>
        <td class="n-fix"><div class="needs-actions">
          <select data-needs="${esc(g.key)}" data-lazy="1" aria-label="Store item for ${esc(g.name)}"><option value="" data-keep>Choose a store item…</option><option value="__none" data-keep>Not a shopping item</option></select>
          <button type="button" class="btn small" data-newitem="${esc(g.key)}" title="Add as a new ingredient in the price list">+ New item</button>
          <button type="button" class="btn small danger" data-needsdel="${esc(g.key)}" title="Remove this line from every recipe it appears in">Delete from recipes</button>
        </div></td>
      </tr>`).join('')}</tbody></table></div>`;
  }
  // Apply a choice to every line in a group.
  async function fixNeeds(key, itemId) {
    const touched = new Set();
    for (const g of needsGroups()) if (g.key === key) for (const l of g.lines) { l.recipe.ingredients[l.idx].itemId = itemId; touched.add(l.recipe); forgetRecipe(l.recipe.id); }
    for (const r of touched) await S.put('recipes', r);
    // Teach the item this wording so future recipes route to it automatically.
    if (itemId !== '__none' && $('#needsLearn').checked && key.length > 1) { addAlias(itemId, key); await savePrefs(); }
    renderAll();
  }
  // Remove every line in a group from its recipes (same as ✕ in Review: the line is hidden,
  // not destroyed, so Undo can bring it back).
  let lastDeleted = null;
  async function deleteNeeds(key) {
    const g = needsGroups().find((x) => x.key === key);
    if (!g) return;
    const touched = new Set();
    for (const l of g.lines) { l.recipe.ingredients[l.idx].removed = true; touched.add(l.recipe); forgetRecipe(l.recipe.id); }
    for (const r of touched) await S.put('recipes', r);
    lastDeleted = { name: g.name, lines: g.lines.map((l) => ({ recipeId: l.recipe.id, idx: l.idx })) };
    renderAll();
    $('#needsStatus').innerHTML = `Deleted “${esc(g.name)}” from ${g.lines.length} recipe line${g.lines.length === 1 ? '' : 's'} (${esc([...touched].map((r) => r.title).join(', '))}). <button type="button" class="btn small" id="needsUndo">Undo</button>`;
  }
  async function undoNeedsDelete() {
    if (!lastDeleted) return;
    const touched = new Set();
    for (const { recipeId, idx } of lastDeleted.lines) {
      const r = state.recipes.find((x) => x.id === recipeId);
      if (r && r.ingredients[idx]) { delete r.ingredients[idx].removed; touched.add(r); forgetRecipe(r.id); }
    }
    for (const r of touched) await S.put('recipes', r);
    $('#needsStatus').textContent = `Restored “${lastDeleted.name}”.`;
    lastDeleted = null;
    renderAll();
  }

  function addAlias(itemId, word) {
    const it = itemById(itemId);
    if (!it || (it.aliases || []).some((a) => P.fold(a) === P.fold(word))) return;
    const custom = state.custom.find((c) => c.id === itemId);
    if (custom) custom.aliases = [...(custom.aliases || []), word];
    else { const o = (state.overrides[itemId] = state.overrides[itemId] || {}); o.aliases = [...(it.aliases || []), word]; }
    rebuildCatalog();
  }

  // ---------- Edit an item (Prices & pantry → Edit) ----------
  let editId = null;
  const BASE_WORD = { g: 'grams', ml: 'millilitres', each: 'count' };
  function sizeRowHtml(p = {}) {
    return `<div class="ie-size">
      <input data-f="label" value="${esc(p.label || '')}" placeholder="Package, e.g. 16 oz bag" aria-label="Package description">
      <input data-f="size" type="number" step="any" min="0" value="${p.size != null ? +(+p.size).toFixed(3) : ''}" placeholder="Size" aria-label="Package size">
      <span class="money-input">$<input data-f="price" type="number" step="0.01" min="0" value="${p.price != null ? (+p.price).toFixed(2) : ''}" placeholder="0.00" aria-label="Price"></span>
      <input data-f="url" type="url" value="${esc(p.url || '')}" placeholder="H-E-B link (optional)" aria-label="H-E-B product link">
      <button type="button" class="btn small ghost" data-ie-remove title="Remove this size" aria-label="Remove this size">✕</button>
    </div>`;
  }
  function openItemEditor(id) {
    const it = itemById(id);
    if (!it) return;
    editId = id;
    const custom = state.custom.some((c) => c.id === id);
    const f = $('#itemForm');
    $('#ieTitle').textContent = `Edit ${it.name}`;
    f.elements.cat.innerHTML = SECTION_ORDER.map((c) => `<option ${c === it.cat ? 'selected' : ''}>${esc(c)}</option>`).join('');
    f.elements.name.value = it.name;
    f.elements.aliases.value = (it.aliases || []).join(', ');
    f.elements.base.value = it.base;
    f.elements.base.disabled = !custom; // built-in conversions depend on the unit
    f.elements.base.title = custom ? '' : 'Built-in items keep their unit so recipe amounts still convert';
    f.elements.cup.value = it.conv && it.conv.cup ? +(+it.conv.cup).toFixed(3) : '';
    f.elements.weight.checked = it.sold === 'weight';
    f.elements.minBuy.value = it.minBuy || '';
    f.elements.note.value = it.note || '';
    $('#ieUnit').textContent = BASE_WORD[it.base];
    $('#ieSizes').innerHTML = (it.pkgs || [it.pkg]).map(sizeRowHtml).join('');
    $('#ieReset').hidden = custom || !state.overrides[id];
    $('#ieDelete').hidden = !custom;
    $('#ieMsg').textContent = '';
    $('#itemDialog').showModal();
    f.elements.name.focus();
  }
  // Create a store item from a recipe line (Review → Store item → "+ New store item…").
  // `pendingNew` holds what to do once it's saved or cancelled.
  let pendingNew = null;
  function openNewItemEditor(ing, onSave, onCancel) {
    const f = $('#itemForm');
    const name = String(ing.name || ing.raw || '').replace(/\s+/g, ' ').trim();
    const unit = ((ing.amounts || [])[0] || {}).unit;
    const info = unit ? P.unitInfo(unit) : null;
    const base = info && info.dim === 'mass' ? 'g' : info && info.dim === 'volume' ? 'ml' : 'each';
    editId = '__new';
    pendingNew = { onSave, onCancel };
    $('#ieTitle').textContent = 'New store item';
    f.elements.cat.innerHTML = SECTION_ORDER.map((c) => `<option ${c === 'Other' ? 'selected' : ''}>${esc(c)}</option>`).join('');
    f.elements.name.value = name.replace(/^./, (c) => c.toUpperCase());
    f.elements.aliases.value = name.toLowerCase();
    f.elements.base.value = base;
    f.elements.base.disabled = false;
    f.elements.base.title = '';
    f.elements.cup.value = '';
    f.elements.weight.checked = false;
    f.elements.minBuy.value = '';
    f.elements.note.value = '';
    $('#ieUnit').textContent = BASE_WORD[base];
    $('#ieSizes').innerHTML = sizeRowHtml();
    $('#ieReset').hidden = true;
    $('#ieDelete').hidden = true;
    $('#ieMsg').innerHTML = `<span class="small">From the recipe line “${esc(ing.raw || name)}”. Choose a section and enter at least one package size and price.</span>`;
    $('#itemDialog').showModal();
    f.elements.cat.focus();
  }
  $('#itemDialog').addEventListener('close', () => {
    // Closed without saving: put the recipe line back as it was.
    if (pendingNew) { const cancel = pendingNew.onCancel; pendingNew = null; if (cancel) cancel(); }
  });

  $('#itemForm').elements.base.addEventListener('change', (e) => { $('#ieUnit').textContent = BASE_WORD[e.target.value]; });
  $('#ieAddSize').addEventListener('click', () => { $('#ieSizes').insertAdjacentHTML('beforeend', sizeRowHtml()); $('#ieSizes').lastElementChild.querySelector('input').focus(); });
  $('#ieReset').addEventListener('click', async () => {
    delete state.overrides[editId];
    rebuildCatalog(); await savePrefs(); renderAll();
    $('#itemDialog').close();
  });
  $('#ieDelete').addEventListener('click', async () => {
    const btn = $('#ieDelete');
    if (btn.dataset.armed !== '1') { btn.dataset.armed = '1'; btn.textContent = 'Click again to delete'; setTimeout(() => { btn.dataset.armed = ''; btn.textContent = 'Delete item'; }, 4000); return; }
    btn.dataset.armed = ''; btn.textContent = 'Delete item';
    state.custom = state.custom.filter((c) => c.id !== editId);
    delete state.overrides[editId];
    rebuildCatalog(); await savePrefs(); renderAll();
    $('#itemDialog').close();
  });
  $('#itemForm').addEventListener('submit', async (e) => {
    if (e.submitter && e.submitter.value === 'cancel') return; // let the dialog close
    e.preventDefault();
    const f = e.target.elements;
    const msg = $('#ieMsg');
    const name = f.name.value.trim();
    const words = [...new Set(f.aliases.value.split(/[,\n;]+/).map((w) => w.trim().toLowerCase()).filter(Boolean))];
    const pkgs = [...$('#ieSizes').children].map((row) => {
      const v = (k) => row.querySelector(`[data-f="${k}"]`).value.trim();
      const p = { label: v('label'), size: parseFloat(v('size')), price: parseFloat(v('price')) };
      if (/^https:\/\/(www\.)?heb\.com\//i.test(v('url'))) p.url = v('url');
      return p;
    });
    if (!name) { msg.innerHTML = '<span class="warn">Give the item a name.</span>'; f.name.focus(); return; }
    const bad = pkgs.findIndex((p) => !(p.size > 0) || !(p.price >= 0));
    if (bad >= 0) { msg.innerHTML = `<span class="warn">Package size ${bad + 1} needs a size above 0 and a price.</span>`; return; }
    pkgs.forEach((p) => { if (!p.label) p.label = `${+p.size.toFixed(2)} ${BASE_WORD[f.base.value]}`; });
    // Keep each price's date unless you changed it; a changed (or new) price is dated now.
    const before = editId !== '__new' && itemById(editId) ? (itemById(editId).pkgs || [itemById(editId).pkg]) : [];
    const now = new Date().toISOString();
    pkgs.forEach((p) => {
      const old = before.find((b) => b.size === p.size && b.label === p.label) || before.find((b) => b.size === p.size);
      if (!old || old.price !== p.price) p.priceAt = now;
      else if (old.priceAt) p.priceAt = old.priceAt;
    });
    const logged = pkgs.filter((p) => p.priceAt === now).map((p) => {
      const old = before.find((b) => b.size === p.size);
      return [p, old && old.priceAt && old.price !== p.price ? old : null];
    });
    pkgs.sort((a, b) => a.size - b.size);
    const aliases = words.length ? words : [name.toLowerCase()];
    const cup = parseFloat(f.cup.value);
    const minBuy = parseFloat(f.minBuy.value);
    const fields = { name, aliases, cat: f.cat.value, note: f.note.value.trim(), sold: f.weight.checked ? 'weight' : 'pkg', minBuy: minBuy > 0 ? minBuy : 0, cup: cup > 0 ? cup : 0 };
    if (editId === '__new') { // brand-new item: start an empty one, filled in just below
      const id = 'custom_' + uid();
      state.custom.push({ id, aliases: [], conv: {}, pkg: pkgs[0] });
      editId = id;
    }
    const custom = state.custom.find((c) => c.id === editId);
    if (custom) {
      Object.assign(custom, { name, aliases, cat: fields.cat, base: f.base.value, note: fields.note || undefined, sold: f.weight.checked ? 'weight' : undefined, minBuy: fields.minBuy || undefined, pkg: pkgs[0], pkgs: pkgs.length > 1 ? pkgs : undefined });
      custom.conv = { ...(custom.conv || {}) }; if (cup > 0) custom.conv.cup = cup; else delete custom.conv.cup;
      delete state.overrides[editId];
    } else {
      state.overrides[editId] = { ...fields, pkgs };
    }
    for (const [p, old] of logged) {
      if (old && !state.priceLog[logKey(editId, p.size)]) logPrice(editId, p.size, old.price, old.priceAt);
      logPrice(editId, p.size, p.price, now);
    }
    rebuildCatalog(); await savePrefs(); renderAll();
    // Point out words another item also uses (yours will win, but it's worth knowing).
    const shared = aliases.map((w) => [w, state.catalog.filter((i) => i.id !== editId && (i.aliases || []).some((a) => P.fold(a) === P.fold(w))).map((i) => i.name)]).filter(([, n]) => n.length);
    const created = pendingNew; pendingNew = null; // so closing doesn't count as cancel
    $('#itemDialog').close();
    if (created && created.onSave) created.onSave(editId, name);
    $('#dataStatus').innerHTML = `Saved ${esc(name)}.` + (shared.length ? ` <span class="small">Also listed on other items: ${shared.map(([w, n]) => `“${esc(w)}” (${esc(n.join(', '))})`).join('; ')}. Recipe lines with these words will use ${esc(name)}.</span>` : '');
  });

  // ---------- Keyboard: Tab (or Enter) moves to the next editable line ----------
  // Editing a box redraws its table, which would throw focus away. So Tab is handled here:
  // save the edit if there was one, then put the cursor in the next box once the redraw is done.
  let pendingFocus = null;
  // keepIfMissing: the box may be in rows that haven't been drawn yet; try again later.
  function restoreFocus(keepIfMissing = false) {
    if (!pendingFocus) return;
    const el = document.querySelector(pendingFocus);
    if (!el && keepIfMissing) return;
    pendingFocus = null;
    if (el) { el.focus(); if (el.select) el.select(); }
  }
  const cssId = (v) => String(v).replace(/["\\]/g, '\\$&');
  function nextEditable(t, back) {
    if (t.matches('#dIngredients input.raw')) {
      const list = [...document.querySelectorAll('#dIngredients input.raw')];
      const n = list[list.indexOf(t) + (back ? -1 : 1)];
      if (n) return `#dIngredients input.raw[data-raw="${n.dataset.raw}"]`;
      return back ? null : '#dNewLine';
    }
    if (t.matches('#priceTable input[data-label], #priceTable input[data-price]')) {
      const list = [...document.querySelectorAll('#priceTable input[data-label], #priceTable input[data-price]')];
      const n = list[list.indexOf(t) + (back ? -1 : 1)];
      if (!n) return null;
      const kind = n.dataset.label != null ? 'label' : 'price';
      return `#priceTable input[data-${kind}="${cssId(n.dataset[kind])}"][data-size="${n.dataset.size || 0}"]`;
    }
    return null;
  }
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    const isLine = t.matches('#dIngredients input.raw, #priceTable input[data-label], #priceTable input[data-price]');
    if (!isLine || !(e.key === 'Tab' || e.key === 'Enter')) return;
    const target = nextEditable(t, e.key === 'Tab' && e.shiftKey);
    if (!target) return; // first/last box: let the browser move on as usual
    e.preventDefault();
    // Leaving the box makes the browser send its usual "changed" signal once (only if the
    // text changed); that saves and redraws, and restoreFocus() then puts the cursor in the
    // next box. If nothing changed, move the cursor straight away.
    pendingFocus = target;
    let changed = false;
    t.addEventListener('change', () => { changed = true; }, { once: true });
    t.blur();
    if (!changed) restoreFocus();
  });

  // ---------- render all ----------
  // Only the tab you're looking at is redrawn; the others are marked out of date and
  // redrawn when you switch to them. While Review is open, only Review (and the tab
  // badges) update; the tab behind it catches up when Review closes.
  const TAB_RENDER = { recipes: () => renderRecipes(), plan: () => renderPlan(), list: () => renderList(), prices: () => renderPrices(), needs: () => renderNeeds() };
  const staleTabs = new Set(Object.keys(TAB_RENDER));
  const activeTab = () => { const b = document.querySelector('.tabs button.active'); return b ? b.dataset.tab : 'recipes'; };
  function renderTabIfStale(name) {
    if (!staleTabs.has(name) || !TAB_RENDER[name]) return;
    staleTabs.delete(name);
    TAB_RENDER[name]();
  }
  // keepActive: the caller updates the visible tab itself (e.g. one edited price row).
  function renderAll(dialogToo = true, keepActive = false) {
    $('#planCount').textContent = state.plan.length;
    const res = PL.computeList(state.recipes, state.plan, state.catalog, opts());
    $('#listTotal').textContent = money(res.total);
    $('#needsCount').textContent = needsGroups().length;
    for (const t of Object.keys(TAB_RENDER)) staleTabs.add(t);
    const dialogOpen = $('#recipeDialog').open || $('#itemDialog').open;
    if (keepActive) staleTabs.delete(activeTab());
    else if (!dialogOpen) renderTabIfStale(activeTab());
    if (dialogToo && $('#recipeDialog').open) renderDialog();
  }

  // ---------- events ----------
  function switchTab(name) {
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.id === `tab-${name}`));
    try { localStorage.setItem('mp-tab', name); } catch (e) { /* ignore */ }
    renderTabIfStale(name);
  }
  // When a dialog closes, bring the tab behind it up to date.
  ['recipeDialog', 'itemDialog'].forEach((id) => $('#' + id).addEventListener('close', () => renderTabIfStale(activeTab())));
  // Price history: open an item's history, remove an entry, download everything as CSV.
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-phist],[data-phdel],#priceCsv');
    if (!t) return;
    if (t.id === 'priceCsv') {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([priceHistoryCsv()], { type: 'text/csv' }));
      a.download = `price-history-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.append(a); a.click(); a.remove(); return;
    }
    if (t.dataset.phist) { openPriceHistory(t.dataset.phist, +t.dataset.psize); return; }
    if (t.dataset.phdel != null && histKey) {
      const L = state.priceLog[histKey] || [];
      L.splice(+t.dataset.phdel, 1);
      await savePrefs(); renderPriceHistory();
      const id = histKey.split('|')[0];
      if (activeTab() === 'prices') { renderPriceTrend(); updatePriceRows(id); }
    }
  });
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-tab],[data-open],[data-plan],[data-unplan],[data-have],[data-reset],[data-delitem],[data-rm],[data-mv],[data-tohdr],[data-unhdr],[data-psort],[data-newitem],[data-edititem],[data-ie-remove],[data-needsdel],#needsUndo,[data-nsort],[data-orig],[data-tagfilter],[data-guide]');
    if (!t) return;
    const d = t.dataset;
    if (d.guide) { openGuide(d.guide); return; }
    if (d.tab) { e.preventDefault(); switchTab(d.tab); return; }
    if (d.edititem) { openItemEditor(d.edititem); return; }
    if (t.id === 'needsUndo') { await undoNeedsDelete(); return; }
    if (d.orig) { showOriginalFromList(d.orig, d.origItem); return; }
    if (d.tagfilter != null) { savedTag = d.tagfilter; renderTagFilter(); $('#fTag').value = d.tagfilter; saveView(); renderRecipes(); return; }
    if (d.nsort) {
      needsSort = needsSort.key === d.nsort ? { key: d.nsort, dir: -needsSort.dir } : { key: d.nsort, dir: 1 };
      try { localStorage.setItem('mp-needs-sort', JSON.stringify(needsSort)); } catch (err) { /* ignore */ }
      renderNeeds();
      const btn = document.querySelector(`[data-nsort="${d.nsort}"]`); if (btn) btn.focus();
      return;
    }
    if (d.needsdel != null) {
      // Ask for a second click first, like other deletes in the app.
      if (t.dataset.armed !== '1') {
        t.dataset.armed = '1'; t.textContent = 'Click again to delete';
        setTimeout(() => { if (t.isConnected) { t.dataset.armed = ''; t.textContent = 'Delete from recipes'; } }, 4000);
        return;
      }
      await deleteNeeds(d.needsdel); return;
    }
    if (t.hasAttribute('data-ie-remove')) { if ($('#ieSizes').children.length > 1) t.closest('.ie-size').remove(); else $('#ieMsg').innerHTML = '<span class="warn">An item needs at least one package size.</span>'; return; }
    if (d.psort) {
      priceSort = priceSort.key === d.psort ? { key: d.psort, dir: -priceSort.dir } : { key: d.psort, dir: 1 };
      try { localStorage.setItem('mp-price-sort', JSON.stringify(priceSort)); } catch (err) { /* ignore */ }
      renderPrices();
      const btn = document.querySelector(`[data-psort="${d.psort}"]`); if (btn) btn.focus();
      return;
    }
    if (d.newitem) {
      // Start the "Add a new ingredient" form with this name; once added, matching lines pick it up.
      const g = needsGroups().find((x) => x.key === d.newitem);
      const name = g ? g.name.replace(/^./, (c) => c.toUpperCase()) : d.newitem;
      switchTab('prices');
      const form = $('#addItemForm');
      form.closest('details').open = true;
      form.elements.name.value = name;
      form.elements.aliases.value = d.newitem;
      form.elements.size.focus();
      form.scrollIntoView({ block: 'center' });
      $('#dataStatus').textContent = `Fill in the package and price for “${name}”, then click Add item. Recipe lines saying “${d.newitem}” will use it.`;
      return;
    }
    if (d.open) { openRecipe(d.open); return; }
    if (d.plan) { if (!state.plan.some((p) => p.recipeId === d.plan)) state.plan.push({ recipeId: d.plan, scale: 1 }); await savePrefs(); renderAll(); return; }
    if (d.unplan) { state.plan = state.plan.filter((p) => p.recipeId !== d.unplan); await savePrefs(); renderAll(); return; }
    if (d.have) { state.pantry.has(d.have) ? state.pantry.delete(d.have) : state.pantry.add(d.have); await savePrefs(); renderAll(); return; }
    if (d.reset) { delete state.overrides[d.reset]; rebuildCatalog(); await savePrefs(); renderAll(); return; }
    if (d.delitem) { state.custom = state.custom.filter((c) => c.id !== d.delitem); rebuildCatalog(); await savePrefs(); renderAll(); return; }
    if (d.rm != null) {
      const r = state.recipes.find((x) => x.id === openId);
      r.ingredients[+d.rm].removed = true;
      await saveOpen(); renderDialog(); return;
    }
    if (d.mv != null || d.tohdr != null || d.unhdr != null) {
      const r = state.recipes.find((x) => x.id === openId); if (!r) return;
      const L = r.ingredients;
      if (d.tohdr != null) { const i = +d.tohdr; L[i] = { raw: L[i].raw.trim(), header: true }; }
      else if (d.unhdr != null) { const i = +d.unhdr; L[i] = P.parseIngredient(L[i].raw); }
      else {
        // Swap with the nearest line that's still shown, so removed lines don't eat a click.
        const i = +d.mv, dir = +d.dir; let k = i + dir;
        while (k >= 0 && k < L.length && L[k].removed) k += dir;
        if (k < 0 || k >= L.length) return;
        [L[i], L[k]] = [L[k], L[i]];
        pendingFocus = `#dIngredients [data-mv="${k}"][data-dir="${dir}"]`;
      }
      await saveOpen(); renderDialog(); return;
    }
  });
  document.addEventListener('change', async (e) => {
    const t = e.target; const d = t.dataset;
    if (d.needs != null && t.value) { await fixNeeds(d.needs, t.value); return; }
    if (d.scale) { const p = state.plan.find((x) => x.recipeId === d.scale); p.scale = +t.value; await savePrefs(); renderAll(); return; }
    if (d.got) { t.checked ? state.checked.add(d.got) : state.checked.delete(d.got); await savePrefs(); renderList(); return; }
    if (d.pantry) { t.checked ? state.pantry.add(d.pantry) : state.pantry.delete(d.pantry); await savePrefs(); renderAll(); return; }
    if (d.price || d.label) {
      const id = d.price || d.label;
      const k = +(d.size || 0);
      const top = (state.overrides[id] = state.overrides[id] || {});
      const o = Array.isArray(top.pkgs) ? top.pkgs[k] : k ? ((top.opts = top.opts || {})[k] = top.opts[k] || {}) : top;
      const cur = itemById(id);
      if (d.price) {
        const v = parseFloat(t.value);
        if (!isNaN(v) && v >= 0) {
          const old = (cur.pkgs || [cur.pkg])[k], now = new Date().toISOString();
          // The first price you type for an item starts its history with the one before, if that was yours too.
          if (old && old.priceAt && !state.priceLog[logKey(id, old.size)]) logPrice(id, old.size, old.price, old.priceAt);
          o.price = v; o.priceAt = now; if (old) logPrice(id, old.size, v, now);
        }
      }
      else o.label = t.value.trim() || (cur.pkgs ? cur.pkgs[k] : cur.pkg).label;
      rebuildCatalog(); await savePrefs();
      // Only this item's rows change, unless the list is sorted by price (then the order may too).
      const sortedByIt = priceSort.key === 'price' || (priceSort.key === 'package' && d.label != null);
      if (!sortedByIt && activeTab() === 'prices') { renderAll(true, true); updatePriceRows(id); renderPriceTrend(); } else renderAll();
      return;
    }
    const r = state.recipes.find((x) => x.id === openId);
    if (r && d.raw != null) {
      const old = r.ingredients[+d.raw];
      if (old.header) {
        const v = t.value.trim();
        r.ingredients[+d.raw] = v ? { raw: v, header: true } : { ...old, removed: true };
        await saveOpen(); renderDialog(); return;
      }
      const p = P.parseIngredient(t.value);
      r.ingredients[+d.raw] = { ...p, itemId: old.itemId, optional: p.optional || old.optional };
      await saveOpen(); renderDialog(); return;
    }
    if (r && d.item != null && t.value === '__new') {
      const idx = +d.item;
      const ing = r.ingredients[idx];
      t.value = ing.itemId || ''; // keep showing the current choice until the new item is saved
      openNewItemEditor(ing, async (newId, name) => {
        ing.itemId = newId;
        await saveOpen(); renderDialog();
        $('#dNote').textContent = `Added “${name}” to the price list and used it for this line. Other lines with the same wording will match it too.`;
      }, () => { $('#dNote').textContent = 'No new store item was added.'; });
      return;
    }
    if (r && d.item != null) { r.ingredients[+d.item].itemId = t.value || undefined; await saveOpen(); renderDialog(); return; }
    if (r && d.opt != null) { r.ingredients[+d.opt].optional = t.checked; await saveOpen(); return; }
  });

  $('#fileInput').addEventListener('change', (e) => { importFiles(e.target.files); e.target.value = ''; });
  $('#folderInput').addEventListener('change', (e) => {
    const files = [...e.target.files];
    if (!files.length) return;
    const folder = (files[0].webkitRelativePath || '').split('/')[0] || 'folder';
    const items = files.filter((f) => !/(^|\/)\./.test(f.webkitRelativePath)).map((f) => ({ file: f, path: f.webkitRelativePath.split('/').slice(1).join('/'), folder }));
    importFiles(items, { fromFolder: folder });
    e.target.value = '';
  });
  $('#cbPick').addEventListener('click', pickBackupFolder);
  $('#cbNow').addEventListener('click', () => runBackup(true));
  $('#cbForget').addEventListener('click', async () => {
    backupFolder = null; backupNeedsPermission = false; clearTimeout(backupTimer);
    try { await S.setKV('backupHandle', null); } catch (e) { /* ignore */ }
    renderBackupBar();
    $('#cbStatus').textContent = 'Automatic backup is off. Files already in the folder are left as they are.';
  });
  $('#cbRestore').addEventListener('click', async () => {
    const btn = $('#cbRestore');
    if (btn.dataset.armed !== '1') {
      btn.dataset.armed = '1'; btn.textContent = 'Click again to restore';
      $('#cbStatus').textContent = 'Restoring brings back every recipe, original file and setting in the backup. Recipes already here with the same ID are replaced; others are kept.';
      setTimeout(() => { btn.dataset.armed = ''; btn.textContent = 'Restore from backup'; }, 5000);
      return;
    }
    btn.dataset.armed = ''; btn.textContent = 'Restore from backup';
    let dir = backupFolder;
    try {
      if (dir) { let p = await dir.queryPermission({ mode: 'read' }); if (p !== 'granted') p = await dir.requestPermission({ mode: 'read' }); if (p !== 'granted') dir = null; }
      if (!dir) dir = await window.showDirectoryPicker({ mode: 'read', id: 'meal-planner-backup' });
    } catch (e) { if (e.name !== 'AbortError') $('#cbStatus').innerHTML = `<span class="warn">Couldn’t open that folder: ${esc(e.message)}</span>`; return; }
    await restoreFromFolder(dir);
  });
  const drop = $('#drop');
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => importFiles(e.dataTransfer.files));
  const typingPause = (fn, ms = 120) => { let t = null; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  $('#search').addEventListener('input', typingPause(renderRecipes));
  $('#searchIngredients').addEventListener('change', renderRecipes);
  $('#priceSearch').addEventListener('input', typingPause(renderPrices));
  // The ingredients list folds away; the choice is remembered, and filtering opens it again.
  {
    const box = $('#priceListBox');
    try { if (localStorage.getItem('mp-pricelist') === 'closed') box.open = false; } catch (e) { /* ignore */ }
    box.addEventListener('toggle', () => { try { localStorage.setItem('mp-pricelist', box.open ? 'open' : 'closed'); } catch (e) { /* ignore */ } });
    for (const id of ['priceSearch', 'pantryOnly', 'seasonOnly', 'guideOnly']) $('#' + id).addEventListener(id === 'priceSearch' ? 'input' : 'change', () => { box.open = true; });
  }
  $('#pantryOnly').addEventListener('change', renderPrices);
  $('#seasonOnly').addEventListener('change', renderPrices);
  $('#needsSearch').addEventListener('input', typingPause(renderNeeds));
  $('#needsPlanOnly').addEventListener('change', renderNeeds);
  $('#includeOptional').addEventListener('change', async (e) => { state.includeOptional = e.target.checked; await savePrefs(); renderAll(); });
  $('#clearChecked').addEventListener('click', async () => { state.checked.clear(); await savePrefs(); renderList(); });
  // Printing is blocked when the app runs inside another page (e.g. a hosted preview).
  if (window.self !== window.top) $('#printList').hidden = true;
  $('#printList').addEventListener('click', () => { switchTab('list'); window.print(); });
  $('#copyList').addEventListener('click', async () => {
    const text = listAsText();
    try { await navigator.clipboard.writeText(text); $('#copyList').textContent = 'Copied ✓'; $('#copyBox').hidden = true; }
    catch (e) { $('#copyText').value = text; $('#copyBox').hidden = false; $('#copyText').select(); }
    setTimeout(() => { $('#copyList').textContent = 'Copy as text'; }, 1500);
  });

  // dialog
  $('#dRegion').addEventListener('click', suggestRegionTags);
  $('#dTitle').addEventListener('change', async (e) => { const r = state.recipes.find((x) => x.id === openId); const v = e.target.value.trim(); if (v && v !== r.title) { r.title = v; r.titleEdited = true; } await saveOpen(); });
  $('#dServings').addEventListener('change', async (e) => { const r = state.recipes.find((x) => x.id === openId); r.servings = +e.target.value || null; await saveOpen(); });
  $('#dAuthor').addEventListener('change', async (e) => { const r = state.recipes.find((x) => x.id === openId); r.author = e.target.value.trim() || null; r.authorEdited = true; await saveOpen(); });
  $('#dTemp').addEventListener('change', async (e) => { const r = state.recipes.find((x) => x.id === openId); r.temp = e.target.value || null; r.tempHow = r.temp ? 'set' : 'none'; r.tempEdited = true; await saveOpen(); });
  function renderDialogTags(r) {
    $('#dTags').innerHTML = (r.tags || []).map((t, i) => `<span class="tag">${esc(t)}<button type="button" class="x" data-rmtag="${i}" aria-label="Remove tag ${esc(t)}" title="Remove">✕</button></span>`).join('');
    $('#tagSuggestions').innerHTML = allTags().filter((t) => !(r.tags || []).some((x) => P.fold(x) === P.fold(t))).map((t) => `<option value="${esc(t)}"></option>`).join('');
  }
  // Suggest region tags: reads the recipe here (lib/regions.js) and adds country/region and UN group tags.
  async function suggestRegionTags() {
    const r = state.recipes.find((x) => x.id === openId);
    const note = $('#dRegionNote');
    if (!r || !window.MP_REGIONS) return;
    const out = window.MP_REGIONS.analyze(r);
    const reasons = (list) => list.map((x) => `${esc(x.cuisine)}: ${esc(x.why.slice(0, 3).join(', '))}`).join('; ');
    if (!out.enough) {
      note.innerHTML = 'Not enough context to place this recipe: no dish name, cuisine word, single-cuisine source or set of telling ingredients points to one region.' +
        (out.hints.length ? ` <span class="why">Weak hints only (${reasons(out.hints)}).</span>` : '') + ' You can still add tags by hand.';
      return;
    }
    r.tags = r.tags || [];
    const added = [];
    for (const raw of out.tags) {
      const t = cleanTag(raw);
      if (t && !r.tags.some((x) => P.fold(x) === P.fold(t))) { r.tags.push(t); added.push(t); }
    }
    renderDialogTags(r);
    if (added.length) await saveOpen();
    note.innerHTML = (added.length ? `Added ${added.map((t) => `<strong>${esc(t)}</strong>`).join(', ')}.` : `Already tagged ${out.tags.map((t) => `<strong>${esc(t)}</strong>`).join(', ')}.`) +
      ` <span class="why">Based on ${reasons(out.reasons)}.</span> Remove any you disagree with using ✕.`;
  }

  async function addTagsFromInput() {
    const r = state.recipes.find((x) => x.id === openId);
    const input = $('#dTagInput');
    const parts = input.value.split(',').map(cleanTag).filter(Boolean);
    input.value = '';
    if (!r || !parts.length) return;
    r.tags = r.tags || [];
    for (const t of parts) if (!r.tags.some((x) => P.fold(x) === P.fold(t))) r.tags.push(t);
    renderDialogTags(r);
    await saveOpen();
  }
  $('#dTagInput').addEventListener('keydown', async (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); await addTagsFromInput(); return; }
    if (e.key === 'Backspace' && !e.target.value) { // remove the last tag
      const r = state.recipes.find((x) => x.id === openId);
      if (r && (r.tags || []).length) { r.tags.pop(); renderDialogTags(r); await saveOpen(); }
    }
  });
  // Picking a suggestion, or leaving the box with text in it, adds the tag too.
  $('#dTagInput').addEventListener('change', addTagsFromInput);
  $('#dTags').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-rmtag]');
    if (!b) return;
    const r = state.recipes.find((x) => x.id === openId);
    r.tags.splice(+b.dataset.rmtag, 1);
    renderDialogTags(r); await saveOpen();
    $('#dTagInput').focus();
  });

  // Sort, group and filter controls
  ['sortBy', 'groupBy', 'fAuthor', 'fTag', 'fTemp', 'fSeason'].forEach((id) => $('#' + id).addEventListener('change', () => { if (id === 'fAuthor') savedAuthor = $('#fAuthor').value; if (id === 'fTag') savedTag = $('#fTag').value; saveView(); renderRecipes(); }));
  $('#fMaxPrice').addEventListener('input', () => { saveView(); renderRecipes(); });
  $('#fTitleLen').addEventListener('input', typingPause(() => { saveView(); renderRecipes(); }));
  $('#clearFilters').addEventListener('click', () => { ['fAuthor', 'fTag', 'fTemp', 'fMaxPrice', 'fSeason', 'fTitleLen'].forEach((id) => { $('#' + id).value = ''; }); savedAuthor = ''; savedTag = ''; $('#search').value = ''; saveView(); renderRecipes(); });
  $('#dAddLine').addEventListener('click', async () => {
    const v = $('#dNewLine').value.trim(); if (!v) return;
    const r = state.recipes.find((x) => x.id === openId);
    r.ingredients.push(P.parseIngredient(v)); $('#dNewLine').value = '';
    await saveOpen(); renderDialog();
  });
  $('#dAddHeading').addEventListener('click', async () => {
    const v = $('#dNewLine').value.trim().replace(/:$/, ''); if (!v) { $('#dNewLine').focus(); return; }
    const r = state.recipes.find((x) => x.id === openId);
    r.ingredients.push({ raw: v, header: true }); $('#dNewLine').value = '';
    await saveOpen(); renderDialog();
  });
  $('#dNewLine').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#dAddLine').click(); } });
  // Show the original file in its own window beside the app, so you can change the
  // ingredient list while reading it. If the browser blocks new windows (the hosted page
  // always does), it's shown below the ingredient list instead.
  function resetPdfView() { $('#dPdf').innerHTML = ''; $('#dViewPdf').textContent = 'Show original'; }

  // Draw a stored file into `container` (which may belong to another window's document).
  async function drawOriginal(f, doc, container, scale = 1.6) {
    container.innerHTML = '';
    if (/^image\//.test(f.blob.type)) {
      const img = doc.createElement('img');
      img.alt = 'Original screenshot';
      img.src = URL.createObjectURL(f.blob);
      container.appendChild(img);
      return;
    }
    const pdfjs = await loadPdfjs();
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(await f.blob.arrayBuffer()) }).promise;
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const vp = page.getViewport({ scale });
      // Always draw in this window: the PDF's fonts are loaded here, and another window
      // can't use them (its text would come out as boxes). For another window, the
      // finished page is handed over as a picture.
      const c = document.createElement('canvas');
      c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      if (doc === document) { container.appendChild(c); continue; }
      const blob = await new Promise((res) => c.toBlob(res, 'image/png'));
      const img = doc.createElement('img');
      img.alt = `Page ${i}`;
      img.src = URL.createObjectURL(blob);
      container.appendChild(img);
    }
  }

  // hint: the recipe line(s) you came to look at, shown under the title.
  function setUpOriginalWindow(win, title, hint) {
    const d = win.document;
    d.open();
    d.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Original: ${esc(title)}</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; background: #3b3f42; color: #eceff1; font: 14px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  header { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #202326; box-shadow: 0 1px 4px rgba(0,0,0,.4); }
  header b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  header .hint { display: block; font-weight: 400; font-size: 12px; color: #f3d27a; overflow: hidden; text-overflow: ellipsis; }
  header button { font: inherit; min-width: 2.2em; padding: 3px 8px; border-radius: 6px; border: 1px solid #5f666b; background: #2d3135; color: inherit; cursor: pointer; }
  header button:focus-visible { outline: 2px solid #8ab4f8; outline-offset: 1px; }
  #zoom { min-width: 3.5em; text-align: center; font-variant-numeric: tabular-nums; color: #b8c0c5; }
  #pages { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 12px; }
  #pages canvas, #pages img { width: var(--w, 100%); max-width: none; height: auto; background: #fff; box-shadow: 0 1px 5px rgba(0,0,0,.45); }
  .msg { padding: 24px; color: #cfd6da; }
</style></head><body>
<header><b>${esc(title)}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</b><button id="zo" title="Zoom out" aria-label="Zoom out">−</button><span id="zoom">100%</span><button id="zi" title="Zoom in" aria-label="Zoom in">+</button><button id="zf" title="Fit to window">Fit</button></header>
<div id="pages"><p class="msg">Loading the original…</p></div>
</body></html>`);
    d.close();
    let pct = 100;
    const apply = () => { d.getElementById('pages').style.setProperty('--w', pct + '%'); d.getElementById('zoom').textContent = pct + '%'; };
    d.getElementById('zi').onclick = () => { pct = Math.min(300, pct + 20); apply(); };
    d.getElementById('zo').onclick = () => { pct = Math.max(40, pct - 20); apply(); };
    d.getElementById('zf').onclick = () => { pct = 100; apply(); };
    return d.getElementById('pages');
  }

  function openSideWindow() {
    if (window.self !== window.top) return null; // the hosted page can't open windows
    const w = Math.max(480, Math.min(860, Math.round(screen.availWidth * 0.45)));
    const h = Math.max(500, screen.availHeight - 60);
    const left = Math.max(0, (screen.availLeft || 0) + screen.availWidth - w - 8);
    try { return window.open('', 'meal-planner-original', `popup=yes,width=${w},height=${h},left=${left},top=${(screen.availTop || 0) + 8}`); } catch (e) { return null; }
  }
  // From the shopping list: open a recipe's original file, with the line the item came from.
  async function showOriginalFromList(recipeId, itemId) {
    const win = openSideWindow();
    const r = state.recipes.find((x) => x.id === recipeId);
    const item = itemById(itemId);
    const status = $('#listStatus');
    const lines = r ? r.ingredients.filter((ing) => !ing.header && !ing.removed && itemFor(ing) && itemFor(ing).id === itemId).map((ing) => ing.raw) : [];
    const hint = item ? `${item.name}: ${lines.join(' · ') || 'see the recipe'}` : '';
    const f = await S.get('files', recipeId);
    if (!f) {
      if (win) win.close();
      status.innerHTML = `<span class="warn">The original file for “${esc(r ? r.title : 'this recipe')}” isn’t stored (recipes restored from a backup don’t include it).</span> It lists: ${esc(lines.join(' · ') || 'nothing for this item')}.`;
      return;
    }
    if (win) {
      try {
        const pages = setUpOriginalWindow(win, r ? r.title : 'Recipe', hint);
        win.focus();
        await drawOriginal(f, win.document, pages, 2);
        status.textContent = `Opened the original “${r ? r.title : 'recipe'}” in its own window.`;
        return;
      } catch (e) { console.error(e); try { win.close(); } catch (e2) { /* ignore */ } }
    }
    // No separate window (blocked, or the hosted page): open Review with the original below.
    openRecipe(recipeId);
    $('#dViewPdf').click();
  }

  $('#dViewPdf').addEventListener('click', async () => {
    const box = $('#dPdf');
    if (box.childElementCount) { resetPdfView(); return; }
    const r = state.recipes.find((x) => x.id === openId);
    // Open the window straight away, while still handling the click, so pop-up blockers allow it.
    const win = openSideWindow();
    const f = await S.get('files', openId);
    if (!f) {
      if (win) win.close();
      box.innerHTML = '<p class="hint">The original file isn\'t stored for this recipe. Recipes restored from a backup don\'t include it.</p>';
      return;
    }
    if (win) {
      try {
        const pages = setUpOriginalWindow(win, r ? r.title : 'Recipe');
        win.focus();
        await drawOriginal(f, win.document, pages, 2);
        $('#dNote').textContent = 'The original is open in its own window. Arrange it beside this one to compare while you edit.';
        return;
      } catch (e) {
        console.error(e);
        if (/pdf|reader|import|fetch/i.test(String(e && e.message))) {
          try { win.document.getElementById('pages').innerHTML = '<p class="msg">This PDF couldn\'t be displayed. The PDF reader needs an internet connection.</p>'; } catch (e2) { /* window closed */ }
          return;
        }
        try { win.close(); } catch (e2) { /* ignore */ }
      }
    }
    // Fallback: show it below the ingredient list.
    $('#dViewPdf').textContent = 'Hide original';
    box.innerHTML = `<p class="hint">${window.self === window.top
      ? 'Your browser blocked the new window, so the original is shown below. Allow pop-ups for this page to open it in its own window next time.'
      : 'The planner is running inside the Claude app or another page, which can\'t open new windows, so the original is shown below. Opened directly in Vivaldi, it opens in its own window.'}</p><div id="dPdfPages" class="pdf-box"></div>`;
    try { await drawOriginal(f, document, $('#dPdfPages'), 1.5); }
    catch (e) { box.insertAdjacentHTML('beforeend', '<p class="warn">This PDF couldn\'t be displayed. The PDF reader needs an internet connection.</p>'); }
  });
  // Read the stored PDF again (e.g. after a parser update, or a scan that failed before).
  let rereadArmed = null;
  $('#dReread').addEventListener('click', async () => {
    const btn = $('#dReread');
    const r = state.recipes.find((x) => x.id === openId);
    if (!rereadArmed) {
      btn.textContent = 'Click again: replaces this list';
      rereadArmed = setTimeout(() => { rereadArmed = null; btn.textContent = 'Read file again'; }, 4000);
      return;
    }
    clearTimeout(rereadArmed); rereadArmed = null;
    const f = await S.get('files', r.id);
    const note = $('#dNote');
    if (!f) { note.innerHTML = '<span class="warn">The original file isn\'t stored for this recipe, so it can\'t be read again.</span>'; btn.textContent = 'Read file again'; return; }
    btn.disabled = true; btn.textContent = 'Reading…';
    try {
      const read = await readFile(await f.blob.arrayBuffer(), r.filename, f.blob.type || 'application/pdf', (msg) => { note.textContent = msg; });
      if (read.lines.length) {
        const parsed = P.parseRecipe(read.lines, r.filename, state.match);
        Object.assign(r, { pdfTitle: parsed.pdfTitle, servings: parsed.servings, ingredients: parsed.ingredients, text: parsed.text, ocr: read.ocr });
        if (!r.authorEdited) r.author = parsed.author || null;
        if (!r.tempEdited) { r.temp = parsed.temp || null; r.tempHow = parsed.tempHow || 'none'; }
        if (!r.titleEdited) r.title = parsed.title;
        note.textContent = `Read ${parsed.ingredients.filter((i) => !i.header).length} ingredient lines${read.ocr ? ' with text recognition. Check them against the original' : ''}.`;
        await saveOpen(); renderDialog();
      } else note.innerHTML = `<span class="warn">Couldn't read any text: ${esc(read.why || 'unknown problem')}.</span>`;
    } catch (e) { note.innerHTML = `<span class="warn">Couldn't read the file: ${esc(e.message)}</span>`; }
    btn.disabled = false; btn.textContent = 'Read file again';
  });

  let deleteArmed = null;
  $('#dDelete').addEventListener('click', async () => {
    const r = state.recipes.find((x) => x.id === openId);
    const btn = $('#dDelete');
    if (!deleteArmed) {
      btn.textContent = 'Click again to delete';
      deleteArmed = setTimeout(() => { deleteArmed = null; btn.textContent = 'Delete recipe'; }, 4000);
      return;
    }
    clearTimeout(deleteArmed); deleteArmed = null; btn.textContent = 'Delete recipe';
    await S.del('recipes', r.id); await S.del('files', r.id); state.hasFile.delete(r.id);
    state.recipes = state.recipes.filter((x) => x.id !== r.id);
    state.plan = state.plan.filter((p) => p.recipeId !== r.id);
    await savePrefs();
    $('#recipeDialog').close(); renderAll();
  });

  // add custom item
  const catSel = $('#addItemForm select[name=cat]');
  catSel.innerHTML = SECTION_ORDER.map((c) => `<option>${esc(c)}</option>`).join('');
  $('#addItemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const name = f.get('name').trim();
    const aliases = [name.toLowerCase(), ...String(f.get('aliases') || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)];
    const item = { id: 'custom_' + uid(), name, cat: f.get('cat'), base: f.get('base'), pkg: { size: +f.get('size'), label: f.get('label') || `${f.get('size')} ${f.get('base')}`, price: +f.get('price'), priceAt: new Date().toISOString() }, aliases, conv: {} };
    if (+f.get('cup')) item.conv.cup = +f.get('cup');
    const url = String(f.get('url') || '').trim();
    if (/^https:\/\/(www\.)?heb\.com\//i.test(url)) item.pkg.url = url;
    state.custom.push(item);
    rebuildCatalog(); await savePrefs(); e.target.reset(); renderAll();
  });

  // backup / restore (recipes + settings; PDFs themselves are not included)
  // Attach original files (PDFs, images) to recipes that already exist: a file goes to every recipe
  // whose saved file name matches (case and folder ignored), or whose id is in a backup-style name
  // (…--<id>.pdf). Recipes that already have their original keep it. Nothing else is changed.
  async function attachOriginals(list) {
    const files = [...list].filter((f) => /\.(pdf|png|jpe?g|webp)$/i.test(f.name));
    const st = $('#dataStatus');
    if (!files.length) { st.innerHTML = '<span class="warn">No PDF or image files were chosen.</span>'; return; }
    const norm = (n) => String(n || '').split(/[\\/]/).pop().normalize('NFC').trim().toLowerCase();
    const byName = new Map();
    for (const r of state.recipes) if (r.filename) { const k = norm(r.filename); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(r.id); }
    const ids = new Set(state.recipes.map((r) => r.id));
    let attached = 0, had = 0, unmatched = 0, failed = 0, done = 0;
    for (const f of files) {
      st.textContent = `Attaching originals: ${++done} of ${files.length}…`;
      let targets = byName.get(norm(f.name)) || [];
      if (!targets.length) { const m = ORIGINAL_RE.exec(f.name); if (m && ids.has(m[1])) targets = [m[1]]; }
      if (!targets.length) { unmatched++; continue; }
      const todo = targets.filter((id) => !state.hasFile.has(id));
      had += targets.length - todo.length;
      if (!todo.length) continue;
      let buf;
      try { buf = await f.arrayBuffer(); } catch (e) { failed += todo.length; continue; }
      for (const id of todo) {
        try { await S.put('files', { id, blob: new Blob([buf], { type: fileType(f) }) }); state.hasFile.add(id); attached++; } catch (e) { failed++; }
      }
    }
    const missing = state.recipes.filter((r) => /\.(pdf|png|jpe?g|webp)$/i.test(r.filename || '') && !state.hasFile.has(r.id)).length;
    renderAll();
    st.innerHTML = `Attached ${attached} original file${attached === 1 ? '' : 's'} to recipes.` +
      (had ? ` ${had} recipe${had === 1 ? ' already had its' : 's already had their'} original and ${had === 1 ? 'was' : 'were'} left as ${had === 1 ? 'it is' : 'they are'}.` : '') +
      (unmatched ? ` ${unmatched} file${unmatched === 1 ? ' matches' : 's match'} no recipe and ${unmatched === 1 ? 'was' : 'were'} skipped.` : '') +
      (failed ? ` <span class="warn">${failed} couldn’t be saved.</span>` : '') +
      ` ${missing ? `${missing} recipe${missing === 1 ? ' still has' : 's still have'} no original file.` : 'Every recipe made from a file now has its original.'} Nothing else was changed.`;
  }
  ['#attachFolder', '#attachFiles'].forEach((sel) => $(sel).addEventListener('change', async (e) => { await attachOriginals(e.target.files); e.target.value = ''; }));
  $('#exportData').addEventListener('click', () => {
    const data = { version: 1, exportedAt: new Date().toISOString(), recipes: state.recipes, plan: state.plan, pantry: [...state.pantry], overrides: state.overrides, custom: state.custom, bought: state.bought, priceLog: state.priceLog, guides: state.guides, weeks: state.weeks };
    const json = JSON.stringify(data);
    $('#backupText').value = json;
    const a = $('#downloadBackup');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = `meal-planner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    $('#backupBox').hidden = false;
  });
  // Inside claude.ai a page can't download files directly; it asks the Claude app to save it.
  $('#downloadBackup').addEventListener('click', async (e) => {
    if (!window.claude || typeof window.claude.use !== 'function') return; // ordinary browser: the link works
    e.preventDefault();
    const filename = e.currentTarget.download || 'meal-planner-backup.json';
    const dl = await window.claude.use('downloads').catch(() => null);
    if (!dl) { $('#dataStatus').innerHTML = '<span class="warn">Saving files isn’t available here. Use <em>Copy backup</em> and paste it into a file instead.</span>'; return; }
    try { await dl.save({ filename, data: $('#backupText').value }); $('#dataStatus').textContent = 'Backup saved.'; }
    catch (err) { if (err && err.code !== 'cancelled' && err.code !== 'declined') $('#dataStatus').innerHTML = `<span class="warn">The backup wasn’t saved (${esc(err.message || err.code || err)}). Use <em>Copy backup</em> instead.</span>`; }
  });
  $('#copyBackup').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#backupText').value); $('#copyBackup').textContent = 'Copied ✓'; }
    catch (e) { $('#backupText').select(); $('#copyBackup').textContent = 'Press Ctrl/Cmd+C to copy'; }
    setTimeout(() => { $('#copyBackup').textContent = 'Copy backup'; }, 2500);
  });
  $('#closeBackup').addEventListener('click', () => { $('#backupBox').hidden = true; });
  // A tag file adds tags to recipes you already have and changes nothing else:
  //   { "app": "meal-planner", "kind": "tags", "tags": [ { "id": "...", "filename": "...", "tags": ["Sichuan", "Chinese"] } ] }
  // Recipes are found by id, or by file name when the id isn't here. Existing tags are kept.
  async function mergeTagFile(data) {
    const list = Array.isArray(data.tags) ? data.tags : [];
    const byRecipeId = new Map(state.recipes.map((r) => [r.id, r]));
    const byFile = new Map(state.recipes.filter((r) => r.filename).map((r) => [r.filename, r]));
    let changed = 0, added = 0, missing = 0;
    for (const row of list) {
      const r = byRecipeId.get(row.id) || (row.filename && byFile.get(row.filename));
      if (!r) { missing++; continue; }
      r.tags = r.tags || [];
      let n = 0;
      for (const raw of row.tags || []) {
        const t = cleanTag(raw);
        if (t && !r.tags.some((x) => P.fold(x) === P.fold(t))) { r.tags.push(t); n++; }
      }
      if (n) { added += n; changed++; forgetRecipe(r.id); await S.put('recipes', r); }
    }
    renderAll();
    $('#dataStatus').innerHTML = `Added ${added} tag${added === 1 ? '' : 's'} to ${changed} recipe${changed === 1 ? '' : 's'}.` +
      (missing ? ` <span class="warn">${missing} recipe${missing === 1 ? ' in the file isn’t' : 's in the file aren’t'} in this planner and ${missing === 1 ? 'was' : 'were'} skipped.</span>` : '');
  }
  // Cookbooks whose recipes always get a set author: a recipe tagged with the book's name (or
  // imported from it) gets that author unless you typed one yourself.
  const BOOK_AUTHORS = [['Start Here', 'Sohla El-Waylly', 'start-here-']];
  function bookAuthor(r) {
    for (const [tag, name, idPrefix] of BOOK_AUTHORS) {
      if (String(r.id || '').startsWith(idPrefix) || (r.tags || []).some((t) => P.fold(t) === P.fold(tag))) return name;
    }
    return null;
  }
  // A recipe file ({ app: 'meal-planner', kind: 'recipes', recipes: [...] }) adds recipes
  // and leaves everything else alone. Recipes already in the planner (same id) are skipped,
  // so your edits to them are kept, unless the file says "replace": true (a revisions file).
  async function mergeRecipeFile(data, opts = {}) {
    const list = Array.isArray(data.recipes) ? data.recipes : [];
    const have = new Set(state.recipes.map((r) => r.id));
    let added = 0, skipped = 0, bad = 0, filled = 0, replaced = 0;
    for (const raw of list) {
      if (!raw || typeof raw.id !== 'string' || !raw.id || typeof raw.title !== 'string' || !Array.isArray(raw.ingredients)) { bad++; continue; }
      if (have.has(raw.id) && data.replace === true) {
        // A revisions file (from the online recipe editor) replaces the recipe's text, ingredients,
        // title, servings and tags. Its id, plan entries, original file and settings stay.
        const cur = state.recipes.find((x) => x.id === raw.id);
        if (cur) {
          cur.title = raw.title.slice(0, 300); cur.titleEdited = true;
          cur.servings = +raw.servings > 0 ? +raw.servings : null;
          if (raw.author) { cur.author = String(raw.author); cur.authorEdited = true; }
          cur.text = String(raw.text || '');
          cur.ingredients = raw.ingredients.filter((g) => g && typeof g.raw === 'string').map((g) => {
            const q = g.header ? { raw: g.raw, header: true } : { ...P.parseIngredient(g.raw), ...(g.optional ? { optional: true } : {}) };
            if (typeof g.itemId === 'string' && g.itemId) q.itemId = g.itemId;
            return q;
          });
          if (Array.isArray(raw.tags)) { cur.tags = []; for (const t of raw.tags) { const c = cleanTag(t); if (c && !cur.tags.some((x) => P.fold(x) === P.fold(c))) cur.tags.push(c); } }
          await S.put('recipes', cur); replaced++;
        }
        continue;
      }
      if (have.has(raw.id)) {
        // Already here: only fill in an author the recipe doesn't have yet (never overwrite yours).
        const cur = state.recipes.find((x) => x.id === raw.id);
        if (cur && raw.author && !cur.author && !cur.authorEdited) { cur.author = String(raw.author); await S.put('recipes', cur); filled++; }
        else if (cur && !cur.authorEdited && bookAuthor(cur) && cur.author !== bookAuthor(cur)) { cur.author = bookAuthor(cur); await S.put('recipes', cur); filled++; }
        skipped++; continue;
      }
      const r = {
        id: raw.id, title: raw.title.slice(0, 300), filename: String(raw.filename || ''), addedAt: Date.now(),
        servings: +raw.servings > 0 ? +raw.servings : null, author: raw.author ? String(raw.author) : null,
        text: String(raw.text || ''), temp: null, tempHow: 'none',
        ingredients: raw.ingredients.filter((g) => g && typeof g.raw === 'string').map((g) => {
          const p = g.header ? { raw: g.raw, header: true } : { ...P.parseIngredient(g.raw), ...(g.optional ? { optional: true } : {}) };
          if (typeof g.itemId === 'string' && g.itemId) p.itemId = g.itemId;
          return p;
        }),
        tags: [],
      };
      for (const t of raw.tags || []) { const c = cleanTag(t); if (c && !r.tags.some((x) => P.fold(x) === P.fold(c))) r.tags.push(c); }
      if (bookAuthor(r)) r.author = bookAuthor(r);
      await S.put('recipes', r);
      have.add(r.id); added++;
    }
    state.recipes = await S.all('recipes');
    renderAll();
    if (opts.quiet) return { added, skipped, bad, filled, replaced };
    $('#dataStatus').innerHTML = `Added ${added} recipe${added === 1 ? '' : 's'}${data.title ? ` from “${esc(data.title)}”` : ''}.${replaced ? ` Updated ${replaced} recipe${replaced === 1 ? '' : 's'} with your revisions.` : ''} ${filled || replaced ? '' : 'Nothing else was changed.'}` +
      (skipped ? ` ${skipped} ${skipped === 1 ? 'was' : 'were'} already here and left as ${skipped === 1 ? 'it is' : 'they are'}${filled ? `, except that ${filled} got the author ${filled === 1 ? 'it was' : 'they were'} missing` : ''}.` : '') +
      (bad ? ` <span class="warn">${bad} entr${bad === 1 ? 'y' : 'ies'} couldn't be read.</span>` : '');
  }
  // A guide file ({ app: 'meal-planner', kind: 'guides', source, guides: [{ itemIds, names, sections }] })
  // adds sections to the guides of the items it names (by id, or by an item's name or words),
  // after what's already there. Sections already in a guide aren't added twice.
  async function mergeGuideFile(data, opts = {}) {
    const list = Array.isArray(data.guides) ? data.guides : [];
    const KINDS = new Set(GL.KINDS.map((k) => k.key));
    const touched = new Map(); // itemId -> sections added
    let unmatched = 0;
    for (const entry of list) {
      const ids = new Set((entry.itemIds || []).filter((id) => itemById(id)));
      const names = new Set((entry.names || []).map(P.fold));
      if (names.size) for (const it of state.catalog) if ([it.name].concat(it.aliases || []).some((w) => names.has(P.fold(w)))) ids.add(it.id);
      if (!ids.size) { unmatched++; continue; }
      const secs = (entry.sections || []).filter((x) => x && typeof x.text === 'string' && x.text.trim())
        .map((x) => ({ kind: KINDS.has(x.kind) ? x.kind : 'other', label: String(x.label || '').slice(0, 120), text: x.text.trim() }));
      for (const id of ids) {
        const cur = guideFor(id);
        const g = cur ? JSON.parse(JSON.stringify(cur)) : { sections: [] };
        delete g.names;
        const seen = new Set(g.sections.map((x) => P.fold(x.text)));
        let n = 0;
        for (const x of secs) if (!seen.has(P.fold(x.text))) { g.sections.push({ ...x }); seen.add(P.fold(x.text)); n++; }
        if (!n) continue;
        const src = String(entry.source || data.source || '').trim();
        if (src && !(g.source || '').includes(src)) g.source = g.source ? `${g.source}; ${src}` : src;
        g.updatedAt = new Date().toISOString();
        state.guides[id] = g;
        touched.set(id, (touched.get(id) || 0) + n);
      }
    }
    await savePrefs();
    for (const t of Object.keys(TAB_RENDER)) staleTabs.add(t);
    renderTabIfStale(activeTab());
    const nSec = [...touched.values()].reduce((a, b) => a + b, 0);
    if (opts.quiet) return { sections: nSec, items: touched.size, unmatched };
    $('#dataStatus').innerHTML = `Added ${nSec} guide section${nSec === 1 ? '' : 's'} to ${touched.size} item${touched.size === 1 ? '' : 's'}${data.title ? ` from “${esc(data.title)}”` : ''}. Nothing else was changed.` +
      (unmatched ? ` <span class="warn">${unmatched} entr${unmatched === 1 ? 'y matches' : 'ies match'} no item in your price list and ${unmatched === 1 ? 'was' : 'were'} skipped.</span>` : '');
  }
  // A recipe file can carry new Prices & pantry items ({ items: [{ id, name, cat, base, pkg, conv, aliases }] }).
  // An item is skipped when its id is already in use or an item with the same name is already there,
  // so loading the file twice (or after you've edited the item) changes nothing.
  const CATS = new Set(CATALOG.map((it) => it.cat));
  async function mergeItemFile(data) {
    const list = Array.isArray(data.items) ? data.items : [];
    const ids = new Set(state.catalog.map((it) => it.id));
    const names = new Set(state.catalog.map((it) => P.fold(it.name)));
    let added = 0, skipped = 0, widened = 0;
    for (const raw of list) {
      if (raw && raw.aliasesOnly && typeof raw.name === 'string') {
        // Extra words for an item you already have (found by name): added to its words, nothing removed.
        const cur = state.catalog.find((it) => P.fold(it.name) === P.fold(raw.name));
        if (!cur) { skipped++; continue; }
        const words = (raw.aliases || []).map((a) => String(a).toLowerCase().trim()).filter(Boolean);
        const mine = state.custom.find((c) => c.id === cur.id);
        const had = new Set((mine ? mine.aliases || [] : cur.aliases || []).map(P.fold));
        const add = words.filter((w) => !had.has(P.fold(w)));
        if (!add.length) continue;
        if (mine) mine.aliases = [...(mine.aliases || []), ...add];
        else state.overrides[cur.id] = { ...(state.overrides[cur.id] || {}), aliases: [...(cur.aliases || []), ...add] };
        widened++; continue;
      }
      if (!raw || typeof raw.name !== 'string' || !raw.name.trim() || !raw.pkg || !(+raw.pkg.size > 0)) { skipped++; continue; }
      const id = /^custom_[A-Za-z0-9_]+$/.test(raw.id || '') ? raw.id : 'custom_' + uid();
      if (ids.has(id) || names.has(P.fold(raw.name))) { skipped++; continue; }
      const base = ['g', 'ml', 'each'].includes(raw.base) ? raw.base : 'g';
      const item = {
        id, name: raw.name.trim().slice(0, 120), cat: CATS.has(raw.cat) ? raw.cat : 'Pantry', base,
        pkg: { size: +raw.pkg.size, label: String(raw.pkg.label || `${raw.pkg.size} ${base}`), price: +raw.pkg.price || 0 },
        aliases: [...new Set((raw.aliases || []).map((a) => String(a).toLowerCase().trim()).filter(Boolean))],
        conv: raw.conv && typeof raw.conv === 'object' ? Object.fromEntries(Object.entries(raw.conv).filter(([, v]) => +v > 0).map(([k, v]) => [k, +v])) : {},
      };
      if (raw.note) item.note = String(raw.note).slice(0, 300);
      if (raw.sold === 'weight') { item.sold = 'weight'; if (+raw.minBuy > 0) item.minBuy = +raw.minBuy; }
      state.custom.push(item); ids.add(id); names.add(P.fold(item.name)); added++;
    }
    if (added || widened) { rebuildCatalog(); await savePrefs(); }
    return { added, skipped, widened };
  }
  // A recipe file can carry the original photos of its recipes: { originals: { key: { type, data (base64) } } }
  // and each recipe { originals: [key, …] }. A recipe that doesn't have an original yet gets its photos as its
  // original file (several photos are stacked into one picture), so Show original opens them.
  async function attachFileOriginals(data, onProgress) {
    const pics = data.originals && typeof data.originals === 'object' ? data.originals : {};
    const blobOf = new Map();
    const getBlob = (k) => {
      if (!blobOf.has(k)) {
        const p = pics[k];
        if (!p || typeof p.data !== 'string') return null;
        const bin = atob(p.data); const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        blobOf.set(k, new Blob([bytes], { type: /^image\/(jpeg|png|webp)$/.test(p.type) ? p.type : 'image/jpeg' }));
      }
      return blobOf.get(k);
    };
    const have = new Set(state.recipes.map((r) => r.id));
    const todo = (data.recipes || []).filter((r) => r && Array.isArray(r.originals) && r.originals.length && have.has(r.id) && !state.hasFile.has(r.id));
    let attached = 0, failed = 0, n = 0;
    for (const r of todo) {
      if (onProgress && ++n % 10 === 0) onProgress(n, todo.length);
      try {
        const blobs = r.originals.map(getBlob).filter(Boolean);
        if (!blobs.length) { failed++; continue; }
        const blob = blobs.length === 1 ? blobs[0] : await stackImages(blobs);
        await S.put('files', { id: r.id, blob });
        state.hasFile.add(r.id); attached++;
      } catch (e) { console.error(e); failed++; }
    }
    return { attached, failed, had: (data.recipes || []).filter((r) => r && Array.isArray(r.originals) && r.originals.length && have.has(r.id)).length - todo.length };
  }
  // Several photos, one under the other, as one JPEG (the width of the widest).
  async function stackImages(blobs) {
    const bms = [];
    for (const b of blobs) bms.push(await createImageBitmap(b));
    const w = Math.max(...bms.map((b) => b.width));
    const gap = 16;
    const hs = bms.map((b) => Math.round(b.height * (w / b.width)));
    const c = document.createElement('canvas');
    c.width = w; c.height = hs.reduce((a, b) => a + b, 0) + gap * (bms.length - 1);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3b3f42'; ctx.fillRect(0, 0, c.width, c.height);
    let y = 0;
    bms.forEach((b, i) => { ctx.drawImage(b, 0, y, w, hs[i]); y += hs[i] + gap; b.close && b.close(); });
    return await new Promise((res, rej) => c.toBlob((x) => (x ? res(x) : rej(new Error('could not make the picture'))), 'image/jpeg', 0.85));
  }
  // Read one Meal Planner JSON file: a recipe, guide, tag or weeks file merges into what's here;
  // a full backup replaces everything (Data tab), or, from the Recipes tab, only adds the recipes you
  // don't have yet. Messages go to #dataStatus; errors are thrown for the caller to show.
  async function importJsonData(data, opts = {}) {
      if (data && data.kind === 'tags') { await mergeTagFile(data); return; }
      if (data && data.kind === 'recipes') {
        // New pantry items first, so the recipes and ingredient notes in the file can match them.
        const it = Array.isArray(data.items) && data.items.length ? await mergeItemFile(data) : null;
        await mergeRecipeFile(data);
        if (it) $('#dataStatus').insertAdjacentHTML('beforeend', ` Added ${it.added} new item${it.added === 1 ? '' : 's'} to Prices &amp; pantry${it.skipped ? ` (${it.skipped} ${it.skipped === 1 ? 'was' : 'were'} already there)` : ''}${it.widened ? ` and taught ${it.widened} of your items more recipe words` : ''}.${it.added ? ' New items’ prices are estimates; check them at the store.' : ''}`);
        // A recipe file can also carry ingredient notes (a guide file's `guides` list), added the same way.
        if (Array.isArray(data.guides) && data.guides.length) {
          const g = await mergeGuideFile(data, { quiet: true });
          $('#dataStatus').insertAdjacentHTML('beforeend', ` Added ${g.sections} ingredient note${g.sections === 1 ? '' : 's'} to ${g.items} item${g.items === 1 ? '' : 's'} in Prices &amp; pantry.` +
            (g.unmatched ? ` <span class="warn">${g.unmatched} note entr${g.unmatched === 1 ? 'y matches' : 'ies match'} no item in your price list and ${g.unmatched === 1 ? 'was' : 'were'} skipped.</span>` : ''));
        }
        // Photos last: they take the longest.
        if (data.originals && typeof data.originals === 'object') {
          const status = $('#dataStatus'), before = status.innerHTML;
          const o = await attachFileOriginals(data, (d, t) => { status.innerHTML = `${before} Attaching original photos: ${d} of ${t}…`; });
          status.innerHTML = before + ` Attached the original photos to ${o.attached} recipe${o.attached === 1 ? '' : 's'}${o.had ? ` (${o.had} already had ${o.had === 1 ? 'its' : 'their'} original)` : ''}; Show original opens them.` +
            (o.failed ? ` <span class="warn">${o.failed} couldn’t be attached.</span>` : '');
        }
        return;
      }
      if (data && data.kind === 'guides') { await mergeGuideFile(data); return; }
      if (data && data.kind === 'weeks') { await loadWeeksFile(data); return; }
      // A file from a newer version of the planner (a kind this copy doesn't know): say so, rather than "not a backup".
      if (data && data.app === 'meal-planner' && data.kind && !Array.isArray(data.recipes)) throw Object.assign(new Error('newer'), { newer: data.kind });
      if (!Array.isArray(data.recipes)) throw new Error('not a Meal Planner backup');
      if (opts.addOnly) {
        // A full backup dropped on the Recipes tab: add only the recipes that aren't here, as saved.
        const have = new Set(state.recipes.map((r) => r.id));
        const fresh = data.recipes.filter((r) => r && typeof r.id === 'string' && r.id && typeof r.title === 'string' && !have.has(r.id));
        if (fresh.length) await S.putMany('recipes', fresh, (d, t) => { $('#dataStatus').textContent = `Adding recipes from the backup: ${d} of ${t}…`; });
        state.recipes = await S.all('recipes'); rebuildCatalog(); renderAll();
        const kept = data.recipes.length - fresh.length;
        $('#dataStatus').innerHTML = `Added ${fresh.length} recipe${fresh.length === 1 ? '' : 's'} from the backup${kept ? ` (${kept} ${kept === 1 ? 'was' : 'were'} already here)` : ''}. Your plan, pantry, prices and settings weren’t changed; to restore all of them, use Restore backup on the Data tab.`;
        return;
      }
      $('#dataStatus').textContent = `Restoring ${data.recipes.length} recipes…`;
      await S.putMany('recipes', data.recipes, (d, t) => { $('#dataStatus').textContent = `Restoring recipes${S.status().mode === 'cloud' ? ' to your cloud library' : ''}: ${d} of ${t}…`; });
      state.recipes = await S.all('recipes');
      state.plan = data.plan || []; state.pantry = new Set(data.pantry || []); state.overrides = data.overrides || {}; state.custom = data.custom || [];
      mergePriceLog(data.priceLog);
      if (data.guides && typeof data.guides === 'object') state.guides = data.guides;
    if (data.weeks && Array.isArray(data.weeks.weeks)) state.weeks = cleanWeeks(data.weeks);
      await mergeChayote(true);
      state.recipes = await S.all('recipes'); await hidePrintChrome(true); await fixRecipeCards(true);
      rebuildCatalog(); await savePrefs(); renderAll();
      await S.idle();
      $('#dataStatus').textContent = `Restored ${data.recipes.length} recipes and your settings${S.status().mode === 'cloud' ? ' to your cloud library' : ''}.`;
  }
  const jsonError = (err) => (err.newer
    ? `<span class="warn">That's a “${esc(err.newer)}” file, made for a newer version of the planner than this one (${APP_VERSION}). Reload the page with Ctrl+Shift+R (Cmd+Shift+R on a Mac) to get the latest version, or replace your copy with the newest download, then try again.</span>`
    : `<span class="warn">That file couldn't be restored: ${esc(err.message)}. Choose a backup saved from this app.</span>`);
  $('#importData').addEventListener('change', async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try { await importJsonData(JSON.parse(await file.text())); } catch (err) { $('#dataStatus').innerHTML = jsonError(err); }
    e.target.value = '';
  });

  // ---------- colourways and dark mode ----------
  (function setUpLook() {
    const PALS = window.MP_PALETTE; if (!PALS) return;
    const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* not remembered */ } };
    const grid = $('#palGrid'), pick = $('#palPick');
    grid.innerHTML = Object.entries(PALS.PAL).map(([k, p]) => {
      const s = PALS.swatch(k);
      return `<button type="button" data-pal="${k}" aria-pressed="false"><span class="sw" style="background:${s.main}" aria-hidden="true"><i style="background:${s.comp}"></i><i style="background:${s.hi}"></i></span>${esc(p.n)}</button>`;
    }).join('');
    const mark = () => grid.querySelectorAll('[data-pal]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pal === document.documentElement.dataset.palette)));
    mark();
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pal]'); if (!b) return;
      save('mp-palette', PALS.apply(b.dataset.pal)); mark();
    });
    document.addEventListener('click', (e) => { if (pick.open && !pick.contains(e.target)) pick.open = false; });
    pick.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pick.open) { pick.open = false; $('#palBtn').focus(); } });
    const dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const isDark = () => document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : !!(dark && dark.matches);
    const showTheme = () => { const d = isDark(); $('#themeBtn').textContent = d ? 'Light mode' : 'Dark mode'; $('#themeBtn').setAttribute('aria-pressed', String(d)); };
    $('#themeBtn').addEventListener('click', () => {
      const want = isDark() ? 'light' : 'dark';
      const sys = dark && dark.matches ? 'dark' : 'light';
      PALS.setTheme(want === sys ? '' : want); // back to matching the computer: follow it again
      save('mp-theme', want === sys ? '' : want); showTheme();
    });
    if (dark && dark.addEventListener) dark.addEventListener('change', showTheme);
    showTheme();
  })();

  // One-time: hide lines a browser added when printing a web page (its date and title at the
  // top of each page, the address at the bottom) and "SCALE 1X 2X 3X" that older imports read
  // as ingredients. They're marked removed, like a line you delete in Review.
  // force: also after restoring a backup made before this change.
  async function hidePrintChrome(force) {
    try {
      if (!force && (await S.getKV('printChromeHidden', false))) return;
      for (const r of state.recipes) {
        let n = 0;
        for (const g of r.ingredients || []) if (!g.removed && !g.header && P.isPrintChromeText(g.raw)) { g.removed = true; n++; }
        if (n) { await S.put('recipes', r); if (typeof forgetRecipe === 'function') forgetRecipe(r.id); }
      }
      await S.setKV('printChromeHidden', true);
    } catch (e) { /* tried again next time */ }
  }
  // Recipe cards from WP Recipe Maker sites (The Foodie Takes Flight, Omnivore's Cookbook…).
  // Lines saved with a "◦" or "▪" bullet in front (The Foodie Takes Flight, Omnivore's Cookbook)
  // used to lose their amounts, so they priced as one package and could match the wrong item
  // ("◦ 6 cloves garlic" → whole cloves). Read them again; your item choices and hidden lines stay.
  const BULLET_RE = /^\s*[◦▪▫●○■□‣⁃∙]/;
  const SHORTHAND_RE = /^\s*[\d½¼¾⅓⅔/ .-]+\s*(T|Tb|TB|Tbs|t|c)\.?\s/; // "1 T oil" was read as one whole bottle
  async function fixRecipeCards(force) {
    try {
      if (!force && (await S.getKV('recipeCardsFixed', false))) return;
      for (const r of state.recipes) {
        let n = 0;
        for (const g of r.ingredients || []) {
          if (g.header || !(BULLET_RE.test(g.raw || '') || SHORTHAND_RE.test(g.raw || ''))) continue;
          const p = P.parseIngredient(g.raw);
          Object.assign(g, { amounts: p.amounts, name: p.name, matchText: p.matchText, fullText: p.fullText, optional: !!(p.optional || g.optional), garnish: p.garnish, free: p.free });
          n++;
        }
        // …and the same sites' "Servings  465 kcal" was read as 465 servings.
        const kcal = String(r.text || '').match(/\bServings\s+(\d+)\s*kcal\b/i);
        if (kcal && +kcal[1] === +r.servings) { const sv = P.servingsFromCard(r.text); if (sv && sv !== +r.servings) { r.servings = sv; n++; } }
        if (n) { await S.put('recipes', r); if (typeof forgetRecipe === 'function') forgetRecipe(r.id); }
      }
      await S.setKV('recipeCardsFixed', true);
    } catch (e) { /* tried again next time */ }
  }
  // force: also after restoring a backup made before this change.
  async function mergeChayote(force) {
    // The built-in Chayote item is gone in favour of the one you added: move any guide you saved
    // for it to your item, and teach your item the other names it matched (choko, mirliton…).
    try {
      const mine = state.custom.find((c) => P.fold(c.name) === 'chayote');
      if (mine && (force || !(await S.getKV('chayoteMerged', false)))) {
        const words = (window.MP_GUIDES && MP_GUIDES.chayote && MP_GUIDES.chayote.names) || [];
        const have = new Set((mine.aliases || []).map(P.fold));
        mine.aliases = [...new Set((mine.aliases || []).map((a) => a.trim()))].concat(words.filter((w) => !have.has(P.fold(w))));
        if (Object.prototype.hasOwnProperty.call(state.guides, 'chayote') && !Object.prototype.hasOwnProperty.call(state.guides, mine.id)) state.guides[mine.id] = state.guides.chayote;
        delete state.guides.chayote;
        for (const r of state.recipes) {
          let n = 0;
          for (const g of r.ingredients || []) if (g.itemId === 'chayote') { g.itemId = mine.id; n++; }
          if (n) await S.put('recipes', r);
        }
        await savePrefs(); await S.setKV('chayoteMerged', true);
      }
    } catch (e) { /* tried again next time */ }
  }
  // ---------- cloud library (hosted planner on claude.ai) ----------
  function showCloudState(st) {
    const el = $('#cloudState'); if (!el) return;
    if (st.mode !== 'cloud') {
      el.hidden = !st.cloudMissing;
      el.innerHTML = st.cloudMissing ? '<span class="warn">Cloud library not connected: using this browser’s copy.</span> <button type="button" class="linkish" id="cloudReload">Try again</button>' : '';
      return;
    }
    el.hidden = false;
    const n = state.recipes ? state.recipes.length : st.loaded;
    if (st.failed) el.innerHTML = `<span class="warn">☁ ${st.failed} change${st.failed === 1 ? '' : 's'} not saved to your cloud library${st.error ? ` (${esc(st.error)})` : ''}.</span> <button type="button" class="linkish" id="cloudRetry">Try again</button>`;
    else if (st.pending) el.textContent = `☁ Saving ${st.pending} change${st.pending === 1 ? '' : 's'} to your cloud library…`;
    else el.textContent = `☁ Cloud library: ${n.toLocaleString()} recipe${n === 1 ? '' : 's'}, all changes saved`;
  }
  S.onStatus = showCloudState;
  document.addEventListener('click', (e) => {
    if (e.target.id === 'cloudRetry') S.retry();
    if (e.target.id === 'cloudReload') location.reload();
  });
  // Another device changed something: load it, unless you're typing here (then offer it).
  let remoteWaiting = false;
  async function applyRemote() {
    remoteWaiting = false; $('#cloudNote').hidden = true;
    state.recipes = await S.all('recipes');
    state.plan = await S.getKV('plan', []);
    const pantry = await S.getKV('pantry', null); if (pantry) state.pantry = new Set(pantry);
    state.overrides = await S.getKV('overrides', {});
    state.custom = await S.getKV('custom', []);
    state.checked = new Set(await S.getKV('checked', []));
    state.hasFile = new Set(await S.keys('files'));
    state.includeOptional = await S.getKV('includeOptional', true);
    state.bought = await S.getKV('bought', []);
    state.priceLog = await S.getKV('priceLog', {}) || {};
    state.guides = await S.getKV('guides', {});
    state.weeks = await S.getKV('weeks', null);
    if (typeof factsCache !== 'undefined') factsCache.clear();
    state.recipes.forEach((r) => { if (typeof forgetRecipe === 'function') forgetRecipe(r.id); });
    rebuildCatalog(); renderAll(); showCloudState(S.status());
  }
  S.onRemoteChange = () => {
    const a = document.activeElement;
    const typing = a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && a.type !== 'checkbox' && a.type !== 'radio';
    if (!typing && !document.querySelector('dialog[open]')) { applyRemote(); return; }
    remoteWaiting = true;
    const n = $('#cloudNote'); n.hidden = false;
    n.innerHTML = '<span>Your library was changed on another device.</span> <button type="button" class="btn small" id="cloudApply">Show the changes</button>';
  };
  document.addEventListener('click', (e) => { if (e.target.id === 'cloudApply') applyRemote(); });
  document.addEventListener('visibilitychange', () => { if (remoteWaiting && document.visibilityState === 'visible' && !document.querySelector('dialog[open]')) applyRemote(); });
  // First time on the cloud: offer to move what this browser already has.
  async function offerMove() {
    const st = S.status();
    if (st.mode !== 'cloud' || st.uncertain || state.recipes.length) return;
    const c = await S.localCounts();
    if (!c.recipes) return;
    const n = $('#cloudNote'); n.hidden = false;
    n.innerHTML = `<span>Your cloud library is empty, and this browser has <strong>${c.recipes.toLocaleString()}</strong> recipe${c.recipes === 1 ? '' : 's'}${c.files ? ` and ${c.files.toLocaleString()} original file${c.files === 1 ? '' : 's'}` : ''} saved from before. Move ${c.recipes === 1 ? 'it' : 'them'} to the cloud, with your plan, prices and settings? This browser’s copy stays as it is.</span>
      <button type="button" class="btn small primary" id="cloudMove">Move to the cloud</button> <button type="button" class="btn small ghost" id="cloudMoveNo">Not now</button>`;
  }
  document.addEventListener('click', async (e) => {
    if (e.target.id === 'cloudMoveNo') { $('#cloudNote').hidden = true; return; }
    if (e.target.id !== 'cloudMove') return;
    const n = $('#cloudNote'); e.target.disabled = true;
    try {
      const r = await S.moveLocalToCloud((t) => { n.innerHTML = `<span>${esc(t)}</span>`; });
      await applyRemote();
      n.hidden = false;
      n.innerHTML = `<span>Moved ${r.recipes.toLocaleString()} recipes, your settings and ${r.files.toLocaleString()} original file${r.files === 1 ? '' : 's'} to your cloud library.${r.skipped ? ` <span class="warn">${r.skipped} original file${r.skipped === 1 ? '' : 's'} couldn’t be moved (${esc(r.why)}); those recipes are there, but Show original won’t work for them.</span>` : ''}</span> <button type="button" class="btn small ghost" id="cloudMoveNo">OK</button>`;
    } catch (err) { n.innerHTML = `<span class="warn">Moving stopped: ${esc(err.message || err.code || err)}. Nothing in this browser was changed; try again later.</span> <button type="button" class="btn small ghost" id="cloudMoveNo">OK</button>`; }
  });

  // Recipes Claude read from photos in chat: merged as a recipe file, then announced.
  function watchInbox() {
    if (S.status().mode !== 'cloud' || !S.watchInbox) return;
    S.watchInbox(async (doc) => {
      const file = doc.file;
      if (!file || file.app !== 'meal-planner') return;
      if (file.kind === 'guides') {
        // Ingredient notes for Prices & pantry, sent from chat; added like a guide file, never replacing what's there.
        const g = await mergeGuideFile(file, { quiet: true });
        const n = $('#cloudNote'); n.hidden = false;
        n.innerHTML = `<span>Added ${g.sections} ingredient note${g.sections === 1 ? '' : 's'} to ${g.items} item${g.items === 1 ? '' : 's'} in Prices &amp; pantry from Claude${file.title ? `: ${esc(file.title)}` : ''}.` +
          (g.unmatched ? ` <span class="warn">${g.unmatched} matched no item in your price list.</span>` : '') + `</span> <button type="button" class="btn small ghost" id="cloudMoveNo">OK</button>`;
        return;
      }
      if (file.kind !== 'recipes') return;
      const r = await mergeRecipeFile(file, { quiet: true });
      const names = (file.recipes || []).filter((x) => x && typeof x.title === 'string').map((x) => x.title).slice(0, 6);
      const n = $('#cloudNote'); n.hidden = false;
      n.innerHTML = `<span>Added ${r.added} recipe${r.added === 1 ? '' : 's'} from Claude${names.length ? `: ${esc(names.join('; '))}${file.recipes.length > names.length ? '…' : ''}` : ''}.` +
        (r.skipped ? ` ${r.skipped} ${r.skipped === 1 ? 'was' : 'were'} already here.` : '') +
        (r.bad ? ` <span class="warn">${r.bad} couldn’t be read.</span>` : '') + `</span> <button type="button" class="btn small ghost" id="cloudMoveNo">OK</button>`;
    });
  }

  // ---------- start ----------
  (async function init() {
    await S.ready;
    if (S.status().mode === 'cloud') {
      document.documentElement.classList.add('cloud');
      const fn = document.getElementById('frameNote');
      if (fn) { const p = fn.querySelector('div'); if (p) p.innerHTML = '<strong>You’re using the hosted planner.</strong> Your recipes, plan and settings are kept in your cloud library on claude.ai, so they’re the same on every device where you open this page. Here it can’t read screenshots or scanned PDFs, back up to a folder, open originals in their own window, or print; for those, use the downloaded copy (it keeps its own recipe list in that browser).'; }
    }
    { const v = document.getElementById('appVersion'); if (v) v.textContent = `Planner version ${APP_VERSION} · reads backups and tag, recipe, guide and weeks files`; }
    try {
      state.recipes = await S.all('recipes');
      state.plan = await S.getKV('plan', []);
      const pantry = await S.getKV('pantry', null);
      state.pantry = new Set(pantry || CATALOG.filter((i) => i.staple).map((i) => i.id));
      state.overrides = await S.getKV('overrides', {});
      state.custom = await S.getKV('custom', []);
      state.checked = new Set(await S.getKV('checked', []));
      state.hasFile = new Set(await S.keys('files'));
      state.includeOptional = await S.getKV('includeOptional', true);
      state.bought = await S.getKV('bought', []);
      state.priceLog = await S.getKV('priceLog', {}) || {};
      state.guides = await S.getKV('guides', {});
      state.weeks = await S.getKV('weeks', null);
    } catch (e) {
      $('#uploadStatus').innerHTML = '<span class="warn">This browser blocked local storage, so nothing you do here will be saved.</span>';
    }
    await mergeChayote(false);
    await hidePrintChrome(false);
    await fixRecipeCards(false);
    // One-time switch: name existing recipes after their files (unless you renamed one yourself).
    try {
      if (!(await S.getKV('titlesFromFilenames', false))) {
        for (const r of state.recipes) {
          if (r.titleEdited || !r.filename) continue;
          const t = P.cleanFilename(r.filename);
          if (t !== r.title) { r.pdfTitle = r.pdfTitle || r.title; r.title = t; await S.put('recipes', r); }
        }
        await S.setKV('titlesFromFilenames', true);
      }
      // One-time: fill in author and serving temperature for recipes imported before these existed.
      for (const r of state.recipes) {
        if ('author' in r && 'temp' in r) continue;
        const lines = String(r.text || '').split('\n');
        if (!('author' in r)) r.author = r.text ? P.detectAuthor(lines, r.filename) : null;
        if (!('temp' in r)) { const t = P.detectServingTemp(r.text, (r.title || '') + ' ' + (r.pdfTitle || '')); r.temp = t.temp; r.tempHow = t.how; }
        await S.put('recipes', r);
      }
      // Source rules (e.g. The Foodie Takes Flight → Jeeca Uy) apply to every recipe on each
      // load, so new rules reach recipes you already have. Authors you typed yourself are kept.
      for (const r of state.recipes) {
        if (r.authorEdited) continue;
        const a = bookAuthor(r) || P.authorFromSource(r.text, r.filename, r.title, r.pdfTitle);
        if (a && r.author !== a) { r.author = a; await S.put('recipes', r); }
      }
    } catch (e) { /* storage blocked; titles stay as they are */ }
    $('#includeOptional').checked = state.includeOptional;
    // The linked recipes folder was removed; forget any saved link so the browser drops its access.
    try { if (await S.getKV('folderHandle', null)) await S.setKV('folderHandle', null); } catch (e) { /* ignore */ }
    if (canRememberFolder) {
      try { backupFolder = await S.getKV('backupHandle', null); lastBackup = await S.getKV('lastBackup', 0); } catch (e) { backupFolder = null; }
    }
    rebuildCatalog();
    let tab = 'recipes';
    try { tab = localStorage.getItem('mp-tab') || tab; } catch (e) { /* ignore */ }
    // The hosted page always opens on Prices & pantry, next to the backup buttons, so a backup is one tap away.
    const startOnBackup = S.status().mode === 'cloud';
    if (startOnBackup) tab = 'prices';
    { const v = loadView(); savedAuthor = v.fAuthor || ''; savedTag = v.fTag || ''; }
    // The price note starts open on wide screens and folded up on phones.
    $('#priceNotice').open = window.innerWidth > 640;
    switchTab(tab);
    renderSeasonNow();
    renderAll();
    renderBackupBar();
    if (startOnBackup) requestAnimationFrame(() => { const b = $('#exportData'); if (b) b.scrollIntoView({ block: 'center' }); });
    if (backupFolder) { // back up on opening if allowed; otherwise show Reconnect
      backupAllowed(false).then((ok) => { backupNeedsPermission = !ok; renderBackupBar(); if (ok && Date.now() - lastBackup > 60 * 60 * 1000) runBackup(false); });
    }
    renderFolderBar();
    showCloudState(S.status());
    offerMove();
    watchInbox();
  })();
})();
