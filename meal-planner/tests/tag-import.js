// Tag file import: node tests/tag-import.js <scratch dir with bk/backup.json and meal-planner-region-tags.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]').catch(() => {});
  await page.setInputFiles('#importData', SP + '/bk/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  // give one recipe an existing tag to make sure it's kept
  await page.evaluate(async () => { const all = await MP_STORE.all('recipes'); const r = all.find((x) => /Egg Foo Young/.test(x.title)); r.tags = ['Christmas', 'chinese']; await MP_STORE.put('recipes', r); });
  await page.reload();
  const before = await page.evaluate(async () => JSON.stringify((await MP_STORE.all('recipes')).map((r) => ({ ...r, tags: undefined }))));
  await page.click('[data-tab="prices"]').catch(() => {});
  const t0 = Date.now();
  await page.setInputFiles('#importData', SP + '/meal-planner-region-tags.json');
  await page.waitForFunction(() => /Added/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  console.log('import took', Date.now() - t0, 'ms:', await page.textContent('#dataStatus'));
  const after = await page.evaluate(async () => JSON.stringify((await MP_STORE.all('recipes')).map((r) => ({ ...r, tags: undefined }))));
  console.log('anything besides tags changed?', before !== after);
  console.log('Egg Foo Young tags:', await page.evaluate(async () => (await MP_STORE.all('recipes')).find((x) => /Egg Foo Young/.test(x.title)).tags));
  await page.setInputFiles('#importData', SP + '/meal-planner-region-tags.json');
  await page.waitForFunction(() => /Added 0/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 60000 });
  console.log('second import:', await page.textContent('#dataStatus'));
  await page.click('[data-tab="recipes"]');
  for (const t of ['American Southern', 'American Chinese', 'Ghanaian', 'UN: African', 'UN: Eastern European']) {
    await page.selectOption('#fTag', t); await page.waitForTimeout(400);
    console.log(t, '→', await page.$$eval('#recipeList .card', (c) => c.length), '|', (await page.textContent('#recipeCount')).trim());
  }
  await page.selectOption('#fTag', 'American Southern'); await page.waitForTimeout(300);
  await page.screenshot({ path: SP + '/tags-southern.png' });
  console.log('tag options:', await page.$$eval('#fTag option', (o) => o.length), '| errors:', errs);
  await b.close();
})();
