// Needs store item sorting + on-demand dropdowns: node tests/needs-sort.js <scratch dir>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => {
    for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); try { localStorage.clear(); } catch (e) {}
    const line = (t) => ({ raw: t, amounts: [{ qty: 1, unit: 'tbsp' }], name: t.replace(/^1 tbsp /, ''), matchText: t.replace(/^1 tbsp /, '') });
    const mk = (id, lines) => ({ id, title: 'Recipe ' + id, filename: id + '.pdf', size: 1, addedAt: 1, text: '', author: null, temp: null, ingredients: lines.map(line) });
    await MP_STORE.put('recipes', mk('a', ['1 tbsp yuzu kosho', '1 tbsp mirin', '1 tbsp doenjang']));
    await MP_STORE.put('recipes', mk('b', ['1 tbsp mirin', '1 tbsp Aleppo-style blend']));
    await MP_STORE.put('recipes', mk('c', ['1 tbsp mirin', '1 tbsp doenjang']));
  });
  await page.reload(); await page.click('.tabs [data-tab=needs]');
  const names = () => page.$$eval('#needsList tbody tr .iname', (e) => e.map((x) => x.textContent));
  console.log('default (most used first):', (await names()).join(', '));
  await page.click('[data-nsort=name]'); console.log('Ingredient A–Z:', (await names()).join(', '), '|', await page.$eval('th[aria-sort]', (t) => t.getAttribute('aria-sort')));
  await page.click('[data-nsort=name]'); console.log('Ingredient Z–A:', (await names()).join(', '), '|', await page.$eval('th[aria-sort]', (t) => t.getAttribute('aria-sort')));
  await page.reload(); await page.click('.tabs [data-tab=needs]'); console.log('remembered after reload:', (await names()).join(', '));
  await page.click('[data-nsort=count]'); console.log('back to most used:', (await names()).join(', '));
  await page.setViewportSize({ width: 390, height: 800 }); await page.click('[data-nsort=name]');
  console.log('phone: sort heading visible:', await page.isVisible('[data-nsort=name]'), '|', (await names()).join(', '));
  // lazy dropdown: full list appears when focused, and choosing works
  await page.setViewportSize({ width: 1200, height: 900 });
  const sel = page.locator('select[data-needs="mirin"]');
  console.log('options before focus:', await sel.evaluate((s) => s.options.length));
  await sel.focus(); console.log('options after focus:', await sel.evaluate((s) => s.options.length));
  await sel.selectOption('soy_sauce'); await page.waitForTimeout(300); console.log('after fixing mirin:', (await names()).join(', '));
  console.log('errors', errs); await b.close();
})();
