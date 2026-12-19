// Guide-file import (Restore backup with kind: 'guides'): node tests/guide-file.js <scratch dir> <guide file>
const { chromium } = require('playwright'); const [SP, FILE] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  // a guide of your own on zucchini first: it should be kept, with the new notes after it
  await page.evaluate(async () => { const g = await MP_STORE.getKV('guides', {}); g.zucchini = { sections: [{ kind: 'serve', label: '', text: 'My zucchini note.' }], updatedAt: '2026-12-18T10:00:00Z' }; await MP_STORE.setKV('guides', g); });
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', FILE); await page.waitForTimeout(1500);
  console.log('status:', await page.textContent('#dataStatus'));
  await page.setInputFiles('#importData', FILE); await page.waitForTimeout(1200);
  console.log('again:', await page.textContent('#dataStatus'));
  const g = await page.evaluate(async () => await MP_STORE.getKV('guides', {}));
  const name = await page.evaluate(async () => Object.fromEntries((await MP_STORE.getKV('custom', [])).map((c) => [c.id, c.name])));
  console.log('items with guides:', Object.keys(g).length, '| custom ones:', Object.keys(g).filter((k) => name[k]).map((k) => name[k]).join(', '));
  console.log('zucchini:', g.zucchini.sections.map((x) => `${x.kind}:${x.label || x.text.slice(0, 20)}`).join(' | '));
  console.log('chayote untouched:', !Object.keys(g).some((k) => name[k] === 'Chayote'));
  await page.check('#guideOnly'); await page.waitForTimeout(500);
  console.log('rows with a guide:', await page.$$eval('#priceTable .guide-has', (e) => e.length));
  await page.uncheck('#guideOnly'); await page.fill('#priceSearch', 'strawberries'); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(400);
  await page.click('#priceTable tr[data-row-item="strawberries"] [data-guide]'); await page.waitForTimeout(300);
  console.log('strawberries:', await page.$$eval('#gBody h3, #gBody h4', (e) => e.map((x) => x.tagName + ' ' + x.textContent).join(' | ')), '\n source:', await page.textContent('#gSource'));
  await page.screenshot({ path: SP + '/atk-strawberries.png' });
  console.log('errors:', errs); await b.close();
})();
