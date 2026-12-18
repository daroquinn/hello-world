// Ingredient guides (Prices & pantry): node tests/guides.js <scratch dir with bk2/backup.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.waitForTimeout(800);
  await page.waitForTimeout(500);
  const CH = await page.evaluate(async () => (await MP_STORE.getKV('custom', [])).find((c) => c.name === 'Chayote').id); // your own Chayote item
  console.log('chayote item:', CH, '| words:', await page.evaluate(async () => (await MP_STORE.getKV('custom', [])).find((c) => c.name === 'Chayote').aliases.join(', ')));
  console.log('built-in chayote gone:', await page.evaluate(() => !MP_CATALOG.CATALOG.some((i) => i.id === 'chayote')));
  const row = (id) => `#priceTable tr[data-row-item="${id === 'chayote' ? CH : id}"]`;
  await page.check('#guideOnly'); await page.waitForTimeout(400);
  console.log('with a guide:', await page.$$eval('#priceTable .iname', (e) => e.map((x) => x.textContent)));
  await page.click(`${row('chayote')} [data-guide]`); await page.waitForTimeout(300);
  console.log('columns:', await page.$$eval('#gBody h3', (e) => e.map((x) => x.textContent)), '| sub:', await page.$$eval('#gBody h4', (e) => e.map((x) => x.textContent)));
  console.log('source:', await page.textContent('#gSource'));
  await page.screenshot({ path: SP + '/guide-view.png' });
  // edit: add a Notes section, save
  await page.click('#gEdit'); await page.click('#gAddSection');
  await page.selectOption('#gSections .g-sec:last-child [data-g=kind]', 'other');
  await page.fill('#gSections .g-sec:last-child [data-g=text]', 'Also called choko or mirliton.');
  await page.click('#gForm button[type=submit]'); await page.waitForTimeout(300);
  console.log('after edit:', await page.$$eval('#gBody h3', (e) => e.map((x) => x.textContent)), '|', await page.textContent('#gSource'));
  await page.click('#gClose');
  // a new guide by pasting text
  await page.uncheck('#guideOnly'); await page.fill('#priceSearch', 'zucchini'); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(400);
  console.log('zucchini button:', await page.textContent(`${row('zucchini')} [data-guide]`));
  await page.click(`${row('zucchini')} [data-guide]`); await page.waitForTimeout(300);
  console.log('opens in edit form:', await page.isVisible('#gForm'), '| starter boxes:', await page.$$eval('#gSections .g-sec', (e) => e.length));
  await page.click('#gForm .g-paste summary');
  await page.fill('#gPasteText', 'Zucchini: Resources\nPurchase and storage\nSelect\nLook for small, firm zucchini\nwith glossy skin.\nStore\nRefrigerate unwashed in a bag\nfor up to a week.\nServe\nGrill, roast or shave raw.');
  await page.click('#gSplit'); await page.waitForTimeout(200);
  console.log('split:', await page.textContent('#gMsg'));
  await page.screenshot({ path: SP + '/guide-edit.png' });
  await page.click('#gForm button[type=submit]'); await page.waitForTimeout(300);
  await page.click('#gClose'); await page.waitForTimeout(200);
  console.log('zucchini button now:', await page.textContent(`${row('zucchini')} [data-guide]`));
  // persists, shows on the shopping list, backup has it
  await page.reload(); await page.waitForTimeout(1500);
  console.log('saved guides:', await page.evaluate(async () => Object.keys(await MP_STORE.getKV('guides', {}))));
  // revert chayote to built-in
  await page.click('[data-tab="prices"]'); await page.fill('#priceSearch', 'chayote'); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(400);
  await page.click(`${row('chayote')} [data-guide]`); await page.click('#gEdit');
  page.once('dialog', (d) => d.accept()); await page.click('#gRevert'); await page.waitForTimeout(300);
  console.log('after revert:', await page.$$eval('#gBody h3', (e) => e.map((x) => x.textContent)), '|', await page.textContent('#gSource'));
  await page.click('#gClose');
  // delete the built-in guide
  await page.click(`${row('chayote')} [data-guide]`); await page.click('#gEdit');
  page.once('dialog', (d) => d.accept()); await page.click('#gDelete'); await page.waitForTimeout(300);
  console.log('after delete:', await page.textContent(`${row('chayote')} [data-guide]`), '| dialog open:', await page.evaluate(() => document.querySelector('#guideDialog').open));
  console.log('backup includes guides:', await page.evaluate(() => { document.querySelector('#exportData').click(); return Object.keys(JSON.parse(document.querySelector('#backupText').value).guides || {}); }));
  // matching: a recipe line "2 chokos, peeled" goes to Chayote
  await page.setViewportSize({ width: 375, height: 800 });
  await page.fill('#priceSearch', 'zucchini'); await page.dispatchEvent('#priceSearch', 'input'); await page.waitForTimeout(400);
  await page.click(`${row('zucchini')} [data-guide]`); await page.waitForTimeout(300);
  console.log('phone overflow:', await page.evaluate(() => document.querySelector('#guideDialog').scrollWidth > document.querySelector('#guideDialog').clientWidth));
  await page.screenshot({ path: SP + '/guide-phone.png' });
  console.log('errors:', errs); await b.close();
})();
