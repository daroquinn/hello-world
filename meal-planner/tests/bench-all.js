// Speed check of every main action: node tests/bench-all.js <scratch dir with pdfs/ and node_modules/pdfjs-dist> [label] [profile]
// Times every main user action on a ~152-recipe library and CPU-profiles the whole run.
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2]; const label = (process.argv[3] || '').padEnd(6);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  let cdp = null; const T = []; // results
  let stepProfile = null;
  await page.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => window.__lt.push(...l.getEntries().map((e) => [e.startTime, e.duration]))).observe({ type: 'longtask', buffered: false }); });
  async function measure(name, fn, settle = 1500) {
    if (!cdp) return;
    const t0 = await page.evaluate(() => { window.__lt = window.__lt || []; window.__lt.length = 0; return performance.now(); });
    const step = process.env.STEP === name;
    if (step) { await cdp.send('Profiler.stop'); await cdp.send('Profiler.start'); }
    const w0 = Date.now(); await fn(); const w1 = Date.now();
    if (step) { await page.waitForTimeout(800); const { profile } = await cdp.send('Profiler.stop'); stepProfile = profile; await cdp.send('Profiler.start'); }
    await page.waitForTimeout(settle);
    const r = await page.evaluate((t0) => { const lt = (window.__lt || []).filter(([s]) => s >= t0 - 5); return { busy: lt.reduce((t, [, d]) => t + d, 0), ready: lt.length ? Math.max(...lt.map(([s, d]) => s + d)) - t0 : 0 }; }, t0);
    T.push({ name, busy: r.busy, ready: Math.max(r.ready, w1 - w0) });
  }
  cdp = await ctx.newCDPSession(page); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 250 }); await cdp.send('Profiler.start');

  await measure('import 19 PDFs', async () => { await page.setInputFiles('#fileInput', fs.readdirSync(SP + '/pdfs').map((f) => SP + '/pdfs/' + f)); await page.waitForFunction(() => /Added \d+/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 120000 }); });
  await page.evaluate(async () => {
    const base = await MP_STORE.all('recipes'); const plan = [];
    for (let k = 1; k < 8; k++) for (const r of base) { const c = JSON.parse(JSON.stringify(r)); c.id = r.id + '_c' + k; c.title = r.title + ' #' + k; c.filename = 'copy' + k + '-' + r.filename; if (k === 3) c.ingredients.push({ raw: '1 tbsp white miso paste', amounts: [{ qty: 1, unit: 'tbsp' }], name: 'white miso paste', matchText: 'white miso paste' }); await MP_STORE.put('recipes', c); }
    const all = await MP_STORE.all('recipes'); for (const r of all.slice(0, 12)) plan.push({ recipeId: r.id, scale: 1 }); await MP_STORE.setKV('plan', plan);
  });
  await measure('start the app (152 recipes)', async () => { await page.reload(); await page.waitForSelector('#recipeList .card'); await page.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => window.__lt.push(...l.getEntries().map((e) => [e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true }); }); }, 2500);
  await measure('type a recipe search', async () => { await page.click('#search'); await page.keyboard.type('pasta', { delay: 40 }); });
  await measure('clear search', async () => { await page.fill('#search', ''); });
  await measure('sort by price', async () => { await page.selectOption('#sortBy', 'price-asc'); });
  await measure('group by author', async () => { await page.selectOption('#groupBy', 'author'); });
  await measure('filter: cold only', async () => { await page.selectOption('#fTemp', 'cold'); });
  await measure('clear filters', async () => { await page.click('#clearFilters'); await page.selectOption('#groupBy', 'none'); await page.selectOption('#sortBy', 'title'); });
  await measure('add recipe to plan', async () => { await page.locator('#recipeList .card [data-plan]').first().click(); });
  await measure('open Review', async () => { await page.locator('#recipeList .card h4').first().click(); await page.waitForSelector('#dIngredients input.raw'); });
  await measure('Review: edit a line', async () => { const r = page.locator('#dIngredients input.raw').nth(2); await r.fill('2 cups baby spinach'); await r.dispatchEvent('change'); });
  await measure('Review: change store item', async () => { const sel = page.locator('#dIngredients select[data-item]').nth(3); await sel.focus(); await sel.selectOption('kale'); });
  await measure('Review: re-read file', async () => { await page.click('#dReread'); await page.click('#dReread'); await page.waitForFunction(() => /Read \d+ ingredient/.test(document.querySelector('#dNote').textContent), null, { timeout: 60000 }); });
  await measure('close Review', async () => { await page.keyboard.press('Escape'); });
  await measure('Plan tab (suggestions)', async () => { await page.click('.tabs [data-tab=plan]'); });
  await measure('change a plan scale', async () => { await page.locator('#planList select').first().selectOption('2'); });
  await measure('Shopping list tab', async () => { await page.click('.tabs [data-tab=list]'); });
  await measure('tick a list item', async () => { await page.locator('#shoppingList input[data-got]').first().click(); });
  await measure('Have it (pantry)', async () => { await page.locator('#shoppingList [data-have]').first().click(); });
  await measure('Needs store item tab', async () => { await page.click('.tabs [data-tab=needs]'); });
  await measure('Prices & pantry tab', async () => { await page.click('.tabs [data-tab=prices]'); });
  await measure('type a price filter', async () => { await page.click('#priceSearch'); await page.keyboard.type('pepper', { delay: 40 }); });
  await measure('clear price filter', async () => { await page.fill('#priceSearch', ''); });
  await measure('sort prices by price', async () => { await page.click('[data-psort=price]'); });
  await measure('edit a price', async () => { const p = page.locator('#priceTable input[data-price]').first(); await p.fill('0.99'); await p.dispatchEvent('change'); });
  await measure('open item editor', async () => { await page.locator('[data-edititem]').first().click(); });
  await measure('save item editor', async () => { await page.click('#ieSave'); });
  await measure('Recipes tab again', async () => { await page.click('.tabs [data-tab=recipes]'); });

  let { profile } = await cdp.send('Profiler.stop'); if (stepProfile) profile = stepProfile;
  const byId = new Map(profile.nodes.map((n) => [n.id, n])); const parent = new Map();
  for (const n of profile.nodes) for (const c of n.children || []) parent.set(c, n.id);
  const incl = new Map(), self = new Map();
  profile.samples.forEach((id, i) => { const dt = profile.timeDeltas[i] || 0; const n0 = byId.get(id); const k0 = key(n0); self.set(k0, (self.get(k0) || 0) + dt); const seen = new Set(); let cur = id; while (cur) { const n = byId.get(cur); const k = key(n); if (!seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) || 0) + dt); } cur = parent.get(cur); } });
  function key(n) { return (n.callFrame.functionName || '(anonymous)') + ' ' + n.callFrame.url.split('/').pop() + ':' + (n.callFrame.lineNumber + 1); }
  console.log(T.map((t) => `${label} ${t.name.padEnd(30)} busy ${String(Math.round(t.busy)).padStart(5)} ms   done in ${String(Math.round(t.ready)).padStart(5)} ms`).join('\n'));
  console.log(`${label} TOTAL busy ${Math.round(T.reduce((s, t) => s + t.busy, 0))} ms`, errs.length ? 'ERRORS ' + errs.join(' | ') : '');
  if (process.argv[4] === 'profile') {
    const ours = (m) => [...m].filter(([k]) => /(app|parse|planner|pdf-extract|catalog|store|seasons-tx)\.js/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 18);
    console.log('\nTop functions, total time including what they call:'); console.log(ours(incl).map(([k, v]) => (v / 1000).toFixed(0).padStart(7) + ' ms  ' + k).join('\n'));
    console.log('\nTop functions, own time:'); console.log(ours(self).map(([k, v]) => (v / 1000).toFixed(0).padStart(7) + ' ms  ' + k).join('\n'));
  }
  await b.close();
})();
