// Colourways and dark mode: node tests/colourways.js <scratch dir with bk/backup.json and meal-planner-region-tags.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 820 }, colorScheme: 'light' }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { await MP_STORE.setKV('folderHandle', { name: 'old' }); localStorage.clear(); });
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.setInputFiles('#importData', SP + '/meal-planner-region-tags.json');
  await page.waitForFunction(() => /Added/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.reload(); await page.click('[data-tab="recipes"]');
  console.log('folder link forgotten:', await page.evaluate(() => MP_STORE.getKV('folderHandle', null)) === null);
  console.log('folder bar buttons:', await page.$$eval('.folderbar:not(.backupbar) .btn', (e) => e.filter((x) => x.offsetParent).map((x) => x.textContent.trim())), '|', await page.textContent('#folderInfo'));
  console.log('default:', await page.evaluate(() => document.documentElement.dataset.palette));
  await page.fill('#search', 'southern'); await page.waitForTimeout(400);
  await page.screenshot({ path: SP + '/cw-heb.png' });
  await page.click('#palBtn'); await page.waitForTimeout(100);
  console.log('choices:', await page.$$eval('#palGrid button', (e) => e.map((x) => x.textContent).join(', ')));
  await page.screenshot({ path: SP + '/cw-picker.png' });
  for (const k of ['cobalt', 'fir', 'amber']) {
    if (!(await page.evaluate(() => document.querySelector('#palPick').open))) await page.click('#palBtn');
    await page.click(`[data-pal="${k}"]`); await page.click('h1'); await page.waitForTimeout(100);
    await page.screenshot({ path: SP + `/cw-${k}.png` });
  }
  await page.click('#themeBtn'); await page.waitForTimeout(100);
  console.log('after dark click:', await page.evaluate(() => [document.documentElement.dataset.theme, getComputedStyle(document.body).backgroundColor]), await page.textContent('#themeBtn'));
  await page.screenshot({ path: SP + '/cw-amber-dark.png' });
  await page.reload(); await page.waitForTimeout(500);
  console.log('after reload:', await page.evaluate(() => [document.documentElement.dataset.palette, document.documentElement.dataset.theme]), await page.textContent('#themeBtn'), '| pressed:', await page.$eval('[aria-pressed="true"][data-pal]', (x) => x.dataset.pal));
  await page.click('#themeBtn'); await page.waitForTimeout(100);
  console.log('back to light follows system:', await page.evaluate(() => [document.documentElement.dataset.theme || '(system)', localStorage.getItem('mp-theme')]));
  await page.setViewportSize({ width: 375, height: 760 }); await page.click('#palBtn'); await page.waitForTimeout(100);
  console.log('phone: page wider than screen?', await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await page.screenshot({ path: SP + '/cw-phone.png' });
  console.log('errors:', errs);
  await b.close();
})();
