// Speed check: node tests/bench-review.js <scratch dir with pdfs/ and node_modules/pdfjs-dist> [label]
// Builds a ~150-recipe library and times common Review-screen edits (main-thread busy time).
// Times common Review-screen edits on a ~150-recipe library.
// Measures "busy" = total main-thread long-task time, and "ready" = when the last long task ended.
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2]; const label = process.argv[3] || '';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.setInputFiles('#fileInput', fs.readdirSync(SP + '/pdfs').map((f) => SP + '/pdfs/' + f));
  await page.waitForFunction(() => /Added \d+/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 120000 });
  // Make ~152 recipes by copying the 19 (no PDFs needed for copies), and plan 12 of them.
  await page.evaluate(async () => {
    const base = await MP_STORE.all('recipes'); const plan = [];
    for (let k = 1; k < 8; k++) for (const r of base) { const c = JSON.parse(JSON.stringify(r)); c.id = r.id + '_c' + k; c.title = r.title + ' #' + k; c.filename = 'copy' + k + '-' + r.filename; await MP_STORE.put('recipes', c); }
    const all = await MP_STORE.all('recipes'); for (const r of all.slice(0, 12)) plan.push({ recipeId: r.id, scale: 1 });
    await MP_STORE.setKV('plan', plan);
  });
  await page.reload(); await page.waitForTimeout(1500);
  console.log(label, 'recipes:', await page.locator('#recipeList .card').count());
  await page.locator('#recipeList .card h4').first().click(); await page.waitForTimeout(800);
  await page.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => window.__lt.push(...l.getEntries().map((e) => [e.startTime, e.duration]))).observe({ type: 'longtask', buffered: false }); });
  async function measure(name, fn) {
    const t0 = await page.evaluate(() => { window.__lt = []; return performance.now(); });
    await fn();
    await page.waitForTimeout(2500);
    const r = await page.evaluate((t0) => { const lt = window.__lt.filter(([s]) => s >= t0 - 5); return { busy: lt.reduce((t, [, d]) => t + d, 0), ready: lt.length ? Math.max(...lt.map(([s, d]) => s + d)) - t0 : 0 }; }, t0);
    console.log(`${label} ${name.padEnd(24)} busy ${String(Math.round(r.busy)).padStart(5)} ms   ready after ${String(Math.round(r.ready)).padStart(5)} ms`);
    return r;
  }
  const raw = () => page.locator('#dIngredients input.raw').nth(2);
  if (process.argv[4] === 'profile') {
    const cdp = await ctx.newCDPSession(page); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start');
    await page.locator('#dIngredients select[data-item]').nth(3).selectOption('kale'); await page.waitForTimeout(3000);
    const { profile } = await cdp.send('Profiler.stop');
    // total time (self + children) per function, from the sampled call tree
    const byId = new Map(profile.nodes.map((n) => [n.id, n])); const parent = new Map();
    for (const n of profile.nodes) for (const c of n.children || []) parent.set(c, n.id);
    const dt = profile.timeDeltas; const counts = new Map();
    profile.samples.forEach((id, i) => { const seen = new Set(); let cur = id; while (cur) { const n = byId.get(cur); const k = (n.callFrame.functionName || '(anon)') + ' ' + n.callFrame.url.split('/').pop() + ':' + n.callFrame.lineNumber; if (!seen.has(k)) { seen.add(k); counts.set(k, (counts.get(k) || 0) + (dt[i] || 0)); } cur = parent.get(cur); } });
    console.log([...counts].filter(([k]) => /\.js/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 22).map(([k, v]) => (v / 1000).toFixed(0).padStart(6) + ' ms  ' + k).join('\n'));
    await b.close(); return;
  }
  const res = [];
  res.push(await measure('edit an ingredient line', async () => { await raw().fill('2 cups baby spinach'); await raw().dispatchEvent('change'); }));
  res.push(await measure('change store item', async () => { await page.locator('#dIngredients select[data-item]').nth(3).selectOption('kale'); }));
  res.push(await measure('toggle optional', async () => { await page.locator('#dIngredients input[data-opt]').nth(4).click(); }));
  res.push(await measure('add a line', async () => { await page.fill('#dNewLine', '1 cup frozen peas'); await page.click('#dAddLine'); }));
  res.push(await measure('remove a line', async () => { await page.locator('#dIngredients button[data-rm]').nth(5).click(); }));
  res.push(await measure('edit servings', async () => { await page.fill('#dServings', '6'); await page.locator('#dServings').dispatchEvent('change'); }));
  res.push(await measure('close Review', async () => { await page.keyboard.press('Escape'); }));
  for (const t of ['plan', 'list', 'prices', 'needs', 'recipes']) res.push(await measure('switch to ' + t + ' tab', async () => { await page.click(`.tabs [data-tab=${t}]`); }));
  res.push(await measure('add recipe to plan', async () => { await page.locator('#recipeList .card [data-plan]').first().click(); }));
  console.log(`${label} TOTAL busy ${Math.round(res.reduce((t, r) => t + r.busy, 0))} ms`, errs.length ? 'ERRORS ' + errs : '');
  await b.close();
})();
