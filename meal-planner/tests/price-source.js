// Price source indicator (Prices & pantry): node tests/price-source.js <scratch dir with bk2/backup.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.waitForTimeout(800);
  const counts = async () => page.$$eval('#priceTable .psrc', (e) => ({ est: e.filter((x) => x.classList.contains('est')).length, mine: e.filter((x) => x.classList.contains('mine')).length, mineText: [...new Set(e.filter((x) => x.classList.contains('mine')).map((x) => x.closest('tr').dataset.rowItem + ': ' + x.textContent))].slice(0, 8) }));
  await page.waitForTimeout(1500);
  console.log('from backup:', await counts());
  const row = (id) => `#priceTable tr[data-row-item="${id}"]`;
  const show = async (id) => page.$$eval(`${row(id)} .psrc`, (e) => e.map((x) => `${x.textContent} [${x.title}]`));
  console.log('kale before:', await show('kale'));
  await page.fill(`${row('kale')} [data-price]`, '2.25'); await page.press(`${row('kale')} [data-price]`, 'Tab'); await page.waitForTimeout(400);
  console.log('kale after typing:', await show('kale'));
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="prices"]'); await page.waitForTimeout(1500);
  console.log('kale after reload:', await show('kale'));
  // edit dialog save without changing the price keeps the date; reset brings back the estimate
  await page.click(`${row('kale')} [data-edititem]`); await page.waitForTimeout(300);
  await page.click('#itemEditor button[type=submit], #ieSave'); await page.waitForTimeout(400);
  console.log('kale after Edit→save:', await show('kale'));
  await page.click(`${row('kale')} [data-reset]`); await page.waitForTimeout(400);
  console.log('kale after reset:', await show('kale'));
  await page.setViewportSize({ width: 375, height: 800 }); await page.waitForTimeout(300);
  await page.fill('#priceSearch', 'kale'); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(400);
  await page.fill(`${row('kale')} [data-price]`, '2.25'); await page.press(`${row('kale')} [data-price]`, 'Tab'); await page.waitForTimeout(400);
  console.log('overflow at 375:', await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await page.locator('#priceTable').screenshot({ path: SP + '/price-src-375.png' });
  await page.setViewportSize({ width: 1100, height: 900 }); await page.fill('#priceSearch', 'kale'); await page.waitForTimeout(300);
  await page.fill('#priceSearch', ''); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(600);
  await page.locator('#priceTable').screenshot({ path: SP + '/price-src.png', clip: undefined }).catch(() => {});
  await page.screenshot({ path: SP + '/price-src-page.png' });
  console.log('errors:', errs); await b.close();
})();
