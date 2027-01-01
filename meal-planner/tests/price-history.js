// Price history (Prices & pantry): node tests/price-history.js <scratch dir>
// Types kale's shelf price on three dates (and fixes a typo on the same day), then checks the
// row's change, the summary, the history dialog, removing an entry, the CSV and backup/restore.
const { chromium } = require('playwright'); const fs = require('fs'); const SP = process.argv[2] || '/tmp';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1100, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.clock.install({ time: new Date('2026-01-05T10:00:00') });
  const row = (id) => `#priceTable tr[data-row-item="${id}"]`;
  const open = async () => { await page.goto('file:///home/user/hello-world/meal-planner/index.html'); await page.waitForTimeout(1200); await page.click('[data-tab="prices"]'); await page.waitForSelector(row('kale')); };
  const type = async (v) => { await page.fill(`${row('kale')} [data-price]`, v); await page.press(`${row('kale')} [data-price]`, 'Tab'); await page.waitForTimeout(300); };
  const log = () => page.evaluate(async () => { const d = await new Promise((r) => { const q = indexedDB.open('meal-planner'); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); return d ? d.name : null; });
  await open();
  console.log('trend before:', (await page.textContent('#priceTrend')).trim().slice(0, 90));
  await type('2.25');
  console.log('after 1 price, change shown?', await page.$$eval(`${row('kale')} .pchg`, (e) => e.length));
  await page.clock.setFixedTime(new Date('2026-04-05T10:00:00')); await open();
  await type('2.59'); await type('2.49'); // typo fixed the same day: one entry
  await page.clock.setFixedTime(new Date('2026-04-06T10:00:00')); await open(); await type('2.49'); // same price again: no entry
  await page.clock.setFixedTime(new Date('2027-01-03T10:00:00')); await open(); await type('2.79');
  const chg = await page.textContent(`${row('kale')} .pchg`); console.log('row change:', chg);
  console.log('trend:', (await page.textContent('#priceTrend')).replace(/\s+/g, ' ').trim());
  await page.click(`${row('kale')} .pchg`); await page.waitForSelector('#histDialog[open]');
  console.log('dialog:', await page.textContent('#phTitle'), '|', await page.textContent('#phSummary'), '| rows', await page.$$eval('.ph-table tbody tr', (e) => e.map((r) => r.textContent.replace(/\s+/g, ' ').trim())), '| chart', await page.$$eval('.ph-chart circle', (e) => e.length));
  await page.locator('#histDialog').screenshot({ path: SP + '/price-history-dialog.png' });
  const [dl] = await Promise.all([page.waitForEvent('download'), page.evaluate(() => 0)]).catch(() => [null]);
  // remove the middle entry (rows are newest first: index 1 in the stored list is the April price)
  await page.click('[data-phdel="1"]'); await page.waitForTimeout(200);
  console.log('after remove:', await page.$$eval('.ph-table tbody tr', (e) => e.length), '|', await page.textContent('#phSummary'));
  await page.click('#histDialog button[value=close]');
  const [csv] = await Promise.all([page.waitForEvent('download'), page.click('#priceCsv')]);
  console.log('csv:', fs.readFileSync(await csv.path(), 'utf8').split('\n'));
  // backup carries the history; a restore into a fresh browser brings it back
  await page.click('#exportData'); const backup = JSON.parse(await page.inputValue('#backupText'));
  console.log('backup priceLog:', JSON.stringify(backup.priceLog));
  fs.writeFileSync(SP + '/ph-backup.json', JSON.stringify(backup));
  const ctx2 = await b.newContext({ viewport: { width: 375, height: 800 } }); const p2 = await ctx2.newPage(); p2.on('pageerror', (e) => errs.push(e.message));
  await p2.goto('file:///home/user/hello-world/meal-planner/index.html'); await p2.waitForTimeout(1200); await p2.click('[data-tab="prices"]');
  await p2.setInputFiles('#importData', SP + '/ph-backup.json');
  await p2.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 60000 }); await p2.waitForTimeout(800);
  await p2.fill('#priceSearch', 'kale'); await p2.dispatchEvent('#priceSearch', 'input'); await p2.waitForTimeout(600);
  console.log('restored row change:', await p2.textContent(`${row('kale')} .pchg`), '| overflow at 375:', await p2.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await p2.screenshot({ path: SP + '/price-history-375.png' });
  console.log('errors:', errs); await b.close();
})();
