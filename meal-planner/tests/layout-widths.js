// Layout check: node tests/layout-widths.js <scratch dir with pdfs/ and node_modules/pdfjs-dist> [tag]
// Measures sideways overflow on every tab and in Review at 1280, 900, 600 and 390 px.
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2]; const tag = process.argv[3] || 'before';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.setInputFiles('#fileInput', fs.readdirSync(SP + '/pdfs').map((f) => SP + '/pdfs/' + f));
  await page.waitForFunction(() => /Added \d+/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 120000 });
  for (const c of ['Pea-tofu', 'Lemongrass']) { await page.locator('.card', { hasText: c }).locator('h4').click(); for (const l of ['1 tablespoon white miso paste', '2 tbsp mirin', '1 tsp yuzu kosho, or to taste (optional, see note)']) { await page.fill('#dNewLine', l); await page.click('#dAddLine'); await page.waitForTimeout(150); } await page.keyboard.press('Escape'); }
  for (const c of ['Tzatziki', 'Kabocha', 'Napa']) await page.locator('.card', { hasText: c }).locator('[data-plan]').click();
  const report = [];
  for (const w of [1280, 900, 600, 390]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const t of ['recipes', 'plan', 'list', 'needs', 'prices']) {
      await page.click(`.tabs [data-tab=${t}]`); await page.waitForTimeout(150);
      const m = await page.evaluate(() => {
        const doc = document.documentElement; const vw = doc.clientWidth;
        const over = doc.scrollWidth - vw; // page sideways scroll
        const wraps = [...document.querySelectorAll('.tab.active .table-wrap')].map((t) => t.scrollWidth - t.clientWidth).filter((x) => x > 2);
        return { over, tableScroll: wraps.length ? Math.max(...wraps) : 0 };
      });
      report.push(`${String(w).padStart(4)}px ${t.padEnd(8)} page overflow ${String(m.over).padStart(4)}px | table needs sideways scroll ${String(m.tableScroll).padStart(4)}px`);
      if ((w === 900 || w === 390) || (w === 1280 && t === 'needs')) await page.screenshot({ path: `${SP}/shots-ui/${tag}-${t}-${w}.png`, fullPage: false });
    }
    await page.click('.tabs [data-tab=recipes]'); await page.locator('#recipeList .card h4').first().click(); await page.waitForTimeout(200);
    const dm = await page.evaluate(() => { const d = document.querySelector('#recipeDialog'); const t = d.querySelector('.table-wrap'); return { dialogW: Math.round(d.getBoundingClientRect().width), tableScroll: t ? t.scrollWidth - t.clientWidth : 0 }; });
    report.push(`${String(w).padStart(4)}px review   dialog ${dm.dialogW}px wide | table needs sideways scroll ${dm.tableScroll}px`);
    if (w === 900 || w === 390) await page.screenshot({ path: `${SP}/shots-ui/${tag}-review-${w}.png` });
    await page.keyboard.press('Escape');
  }
  console.log(report.join('\n')); console.log('errors', errs); await b.close();
})();
