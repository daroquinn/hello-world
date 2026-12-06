// Keyboard check: node tests/tab-keys.js <scratch dir with pdfs/ and node_modules/pdfjs-dist> [label]
const { chromium } = require('playwright'); const SP = process.argv[2]; const label = process.argv[3];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.setInputFiles('#fileInput', [SP + '/pdfs/e063f406-Pea-tofu_soup.pdf']);
  await page.waitForFunction(() => /Added/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 60000 });
  await page.locator('.card h4').first().click();
  const where = () => page.evaluate(() => { const a = document.activeElement; if (!a) return 'nothing'; if (a.matches('input.raw')) return 'line ' + a.dataset.raw + ' "' + a.value + '"'; if (a.id) return '#' + a.id; return a.tagName.toLowerCase() + (a.dataset.item ? ' store-item ' + a.dataset.item : a.dataset.opt ? ' optional ' + a.dataset.opt : a.dataset.rm ? ' remove ' + a.dataset.rm : a.dataset.label ? ' package ' + a.dataset.label : a.dataset.price ? ' price ' + a.dataset.price : ''); });
  const first = page.locator('#dIngredients input.raw').first();
  await first.click(); await first.fill('2 tbsp extra virgin olive oil');
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); console.log(label, 'Review: edit line, Tab ->', await where());
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); console.log(label, 'Review: Tab again (no edit) ->', await where());
  await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(300); console.log(label, 'Review: Shift+Tab ->', await where());
  const n = await page.locator('#dIngredients input.raw').count();
  await page.locator('#dIngredients input.raw').nth(n - 1).click(); await page.keyboard.press('Tab'); await page.waitForTimeout(300); console.log(label, 'Review: Tab from last line ->', await where());
  console.log(label, 'edit saved:', await page.evaluate(async () => (await MP_STORE.all('recipes'))[0].ingredients[0].raw));
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.click('.tabs [data-tab=prices]'); await page.fill('#priceSearch', 'onion');
  const p = page.locator('#priceTable input[data-price]').first(); await p.click(); await p.fill('0.95');
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); console.log(label, 'Prices: edit price, Tab ->', await where());
  const l = page.locator('#priceTable input[data-label]').nth(1); await l.click(); await l.fill('each, large');
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); console.log(label, 'Prices: edit package, Tab ->', await where());
  console.log(label, 'price saved:', await page.evaluate(async () => JSON.stringify((await MP_STORE.getKV('overrides', {})))));
  // Enter in a Review line also moves down; several Tabs in a row walk the lines in order
  await page.click('.tabs [data-tab=recipes]'); await page.locator('.card h4').first().click();
  await page.locator('#dIngredients input.raw').nth(1).click(); await page.keyboard.press('Enter'); await page.waitForTimeout(200); console.log(label, 'Review: Enter ->', await where());
  const seq = []; await page.locator('#dIngredients input.raw').first().click();
  for (let k = 0; k < 4; k++) { await page.keyboard.press('Tab'); await page.waitForTimeout(150); seq.push((await where()).replace(/ ".*/, '')); }
  console.log(label, 'Review: 4 Tabs ->', seq.join(' → '));
  console.log(label, 'errors', errs); await b.close();
})();
