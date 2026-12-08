// Recipe tags: node tests/tags.js <scratch dir with pdfs/ and node_modules/pdfjs-dist>
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 950 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.setInputFiles('#fileInput', fs.readdirSync(SP + '/pdfs').map((f) => SP + '/pdfs/' + f));
  await page.waitForFunction(() => /Added \d+/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 120000 });
  const tagRecipe = async (title, tags) => {
    await page.locator('#recipeList .card', { hasText: title }).first().locator('h4').click();
    for (const t of tags) { await page.fill('#dTagInput', t); await page.keyboard.press('Enter'); await page.waitForTimeout(80); }
    const shown = await page.$$eval('#dTags .tag', (e) => e.map((x) => x.textContent.replace('✕', '').trim()));
    await page.keyboard.press('Escape'); return shown;
  };
  console.log('Beetroot tags:', await tagRecipe('Baked beetroot', ['Winter solstice', 'Baltics', 'vegan']));
  console.log('Tzatziki tags:', await tagRecipe('Tzatziki', ['Christmas, Thanksgiving', 'salad']));
  console.log('Napa tags (case reuse):', await tagRecipe('Napa', ['american chinese', 'VEGAN']));
  console.log('Cowboy tags:', await tagRecipe('Cowboy', ['Christmas']));
  // search finds tags
  const titles = () => page.$$eval('#recipeList .card h4', (e) => e.map((x) => x.textContent));
  await page.fill('#search', 'solstice'); await page.waitForTimeout(300); console.log('search "solstice":', await titles());
  await page.fill('#search', 'vegan'); await page.waitForTimeout(300); console.log('search "vegan":', await titles(), '| highlighted tags:', await page.$$eval('.tag.hit', (e) => e.map((x) => x.textContent)));
  await page.fill('#search', 'american chin'); await page.waitForTimeout(300); console.log('search "american chin":', await titles());
  await page.fill('#search', ''); await page.waitForTimeout(300);
  // click a tag chip to filter
  await page.locator('.card', { hasText: 'Cowboy' }).locator('[data-tagfilter="Christmas"]').click();
  console.log('clicked Christmas chip:', await titles(), '| Tag filter:', await page.inputValue('#fTag'), '|', await page.textContent('#recipeCount'));
  await page.selectOption('#fTag', '__none'); console.log('No tags count:', (await titles()).length);
  await page.click('#clearFilters');
  await page.selectOption('#groupBy', 'tag');
  console.log('group by tag:', await page.$$eval('.group-head', (h) => h.map((x) => x.textContent.replace(/\s+/g, ' ').trim())));
  await page.screenshot({ path: SP + '/tags-group.png' });
  await page.selectOption('#groupBy', 'none');
  // remove a tag (✕ and Backspace), suggestions list, persistence
  await page.locator('#recipeList .card', { hasText: 'Baked beetroot' }).locator('h4').click();
  console.log('suggestions offered:', await page.$$eval('#tagSuggestions option', (o) => o.map((x) => x.value)));
  await page.click('#dTags [data-rmtag="1"]'); await page.waitForTimeout(100);
  await page.focus('#dTagInput'); await page.keyboard.press('Backspace'); await page.waitForTimeout(100);
  console.log('after ✕ Baltics and Backspace:', await page.$$eval('#dTags .tag', (e) => e.map((x) => x.textContent.replace('✕', '').trim())));
  await page.screenshot({ path: SP + '/tags-review.png' });
  await page.keyboard.press('Escape');
  await page.reload(); await page.waitForTimeout(500);
  console.log('after reload:', await page.evaluate(async () => (await MP_STORE.all('recipes')).filter((r) => (r.tags || []).length).map((r) => r.title + ': ' + r.tags.join(', '))));
  await page.setViewportSize({ width: 390, height: 800 }); await page.waitForTimeout(200);
  console.log('phone overflow:', await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  console.log('errors', errs); await b.close();
})();
