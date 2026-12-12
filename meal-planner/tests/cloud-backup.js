// Cloud backup + restore with a simulated folder: node tests/cloud-backup.js <scratch dir with pdfs/, shots/ and node_modules>
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2];
// An in-memory folder that behaves like the browser's File System Access API (enough for the app).
const fakeFs = () => {
  const mkDir = (name, store) => ({
    kind: 'directory', name,
    async getFileHandle(n, o = {}) { if (!store.has(n)) { if (!o.create) { const e = new Error('not found'); e.name = 'NotFoundError'; throw e; } store.set(n, { kind: 'file', data: new Blob([]) }); } const ent = store.get(n); return { kind: 'file', name: n, async getFile() { return new File([ent.data], n, { type: ent.data.type }); }, async createWritable() { const parts = []; return { async write(d) { parts.push(d); }, async close() { ent.data = new Blob(parts); } }; } }; },
    async getDirectoryHandle(n, o = {}) { if (!store.has(n)) { if (!o.create) { const e = new Error('not found'); e.name = 'NotFoundError'; throw e; } store.set(n, { kind: 'directory', store: new Map() }); } return mkDir(n, store.get(n).store); },
    async *entries() { for (const [n, e] of store) yield [n, e.kind === 'directory' ? mkDir(n, e.store) : { kind: 'file', name: n, async getFile() { return new File([e.data], n); } }]; },
    async removeEntry(n) { store.delete(n); },
    async queryPermission() { return 'granted'; }, async requestPermission() { return 'granted'; },
  });
  window.__root = new Map();
  window.__dump = async () => { const out = {}; const walk = async (m, p) => { for (const [n, e] of m) { if (e.kind === 'directory') await walk(e.store, p + n + '/'); else out[p + n] = { size: e.data.size, b64: await (async () => { const u = new Uint8Array(await e.data.arrayBuffer()); let bin = ''; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); })() }; } }; await walk(window.__root, ''); return out; };
  window.__load = (dump) => { for (const [path, f] of Object.entries(dump)) { const parts = path.split('/'); let m = window.__root; for (const d of parts.slice(0, -1)) { if (!m.has(d)) m.set(d, { kind: 'directory', store: new Map() }); m = m.get(d).store; } const bin = Uint8Array.from(atob(f.b64), (c) => c.charCodeAt(0)); m.set(parts.at(-1), { kind: 'file', data: new Blob([bin]) }); } };
  window.showDirectoryPicker = async () => mkDir('My Drive/Meal planner backup', window.__root);
};
(async () => {
  const b = await chromium.launch();
  const route = async (ctx) => ctx.route(/cdn\.jsdelivr\.net\/npm\/(pdfjs-dist@4\.10\.38\/build|tesseract\.js@5\.1\.1\/dist|tesseract\.js-core@5\.1\.1|@tesseract\.js-data\/eng@1\.0\.0)\/(.*)$/, (r) => { const u = r.request().url(); const map = [[/pdfjs-dist@4\.10\.38\/build\/(.*)$/, 'node_modules/pdfjs-dist/build/'], [/tesseract\.js@5\.1\.1\/dist\/(.*)$/, 'node_modules/tesseract.js/dist/'], [/tesseract\.js-core@5\.1\.1\/(.*)$/, 'node_modules/tesseract.js-core/'], [/@tesseract\.js-data\/eng@1\.0\.0\/(.*)$/, 'node_modules/@tesseract.js-data/eng/']]; for (const [re, dir] of map) { const m = u.match(re); if (m) { const f = m[1]; return r.fulfill({ path: SP + '/' + dir + f, contentType: f.endsWith('.wasm') ? 'application/wasm' : f.endsWith('.gz') ? 'application/gzip' : 'text/javascript', headers: { 'access-control-allow-origin': '*' } }); } } });
  // ---- computer 1: make some recipes, then back up ----
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); await route(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(fakeFs);
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); await MP_STORE.setKV('backupHandle', null); await MP_STORE.setKV('lastBackup', 0); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  console.log('bar before:', (await page.textContent('#cbInfo')).slice(0, 60));
  await page.setInputFiles('#fileInput', [SP + '/pdfs/c93dd29c-Baked_beetroot_spice.pdf', SP + '/pdfs/e063f406-Pea-tofu_soup.pdf', SP + '/pdfs/90db35b0-Cowboy_Cookies.pdf', SP + '/shots/Creamy pea and tofu soup.png']);
  await page.waitForFunction(() => /Added \d+/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 120000 });
  await page.locator('.card', { hasText: 'Cowboy' }).locator('h4').click(); await page.fill('#dTagInput', 'Christmas'); await page.keyboard.press('Enter'); await page.waitForTimeout(100); await page.keyboard.press('Escape');
  await page.locator('.card', { hasText: 'Baked beetroot' }).locator('[data-plan]').click();
  // 16 old snapshots already in the folder, to check that only the newest 14 are kept
  await page.evaluate(() => { const s = new Map(); for (let d = 1; d <= 16; d++) s.set(`meal-planner-backup-2026-11-${String(d).padStart(2, '0')}.json`, { kind: 'file', data: new Blob(['{}']) }); window.__root.set('snapshots', { kind: 'directory', store: s }); });
  await page.click('#cbPick'); await page.waitForFunction(() => /Backed up/.test(document.querySelector('#cbStatus').textContent), null, { timeout: 30000 });
  console.log('first backup:', await page.textContent('#cbStatus'));
  console.log('bar:', await page.textContent('#cbInfo'));
  let dump = await page.evaluate(() => window.__dump());
  console.log('folder:', Object.keys(dump).filter((k) => !k.startsWith('snapshots/')).map((k) => `${k} (${dump[k].size} bytes)`).join('\n        '));
  const snaps = Object.keys(dump).filter((k) => k.startsWith('snapshots/')).sort();
  console.log('snapshots kept:', snaps.length, '| newest:', snaps.at(-1), '| oldest kept:', snaps[0]);
  const j = JSON.parse(Buffer.from(dump['meal-planner-backup.json'].b64, 'base64').toString());
  console.log('backup json: recipes', j.recipes.length, '| tags', j.recipes.filter((r) => (r.tags || []).length).map((r) => r.title + ':' + r.tags), '| plan', j.plan.length, '| pantry', j.pantry.length);
  // a change is backed up automatically (15 s later); renaming a recipe renames its original file
  await page.locator('.card', { hasText: 'Pea-tofu' }).locator('h4').click(); await page.fill('#dTitle', 'Green pea soup'); await page.press('#dTitle', 'Tab'); await page.keyboard.press('Escape');
  const t0 = Date.now(); await page.waitForFunction(() => /just now/.test(document.querySelector('#cbInfo').textContent) && window.__root.get('originals') && [...window.__root.get('originals').store.keys()].some((n) => n.startsWith('Green pea soup--')), null, { timeout: 40000 });
  dump = await page.evaluate(() => window.__dump());
  console.log(`auto backup after ${Math.round((Date.now() - t0) / 1000)} s:`, Object.keys(dump).filter((k) => k.startsWith('originals/')).join(' | '));
  // switching away backs up immediately
  await page.locator('.card', { hasText: 'Cowboy' }).locator('[data-plan]').click(); await page.waitForTimeout(300);
  console.log('waiting backup scheduled:', /just now|min ago/.test(await page.textContent('#cbInfo')));
  await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(800);
  dump = await page.evaluate(() => window.__dump());
  console.log('after switching away, plan in backup:', JSON.parse(Buffer.from(dump['meal-planner-backup.json'].b64, 'base64').toString()).plan.length);
  console.log('computer 1 errors', errs);
  // ---- computer 2: empty browser, restore from the same cloud folder ----
  const ctx2 = await b.newContext({ viewport: { width: 1200, height: 900 } }); await route(ctx2); const p2 = await ctx2.newPage();
  const errs2 = []; p2.on('pageerror', (e) => errs2.push(e.message));
  await p2.addInitScript(fakeFs);
  await p2.goto('file:///home/user/hello-world/meal-planner/index.html');
  await p2.evaluate((d) => window.__load(d), dump);
  console.log('computer 2 before restore:', await p2.locator('#recipeList .card').count(), 'recipes');
  await p2.click('#cbRestore'); await p2.click('#cbRestore');
  await p2.waitForFunction(() => /Restored/.test(document.querySelector('#cbStatus').textContent), null, { timeout: 30000 });
  console.log('restore:', await p2.textContent('#cbStatus'));
  console.log('cards:', await p2.$$eval('#recipeList .card h4', (e) => e.map((x) => x.textContent)), '| plan badge', await p2.textContent('#planCount'));
  console.log('tags back:', await p2.$$eval('.card .tag', (e) => e.map((x) => x.textContent)));
  const stored = await p2.evaluate(async () => (await MP_STORE.all('files')).map((f) => f.blob.type + ' ' + f.blob.size));
  console.log('original files restored:', stored.length, stored.join(', '));
  await p2.locator('.card', { hasText: 'Green pea soup' }).locator('h4').click();
  const [pop] = await Promise.all([p2.waitForEvent('popup'), p2.click('#dViewPdf')]); await pop.waitForSelector('#pages img', { timeout: 30000 });
  console.log('restored original opens:', await pop.title(), await pop.locator('#pages img').count(), 'page(s)');
  console.log('computer 2 errors', errs2);
  await b.close();
})();
