// Suggest region tags in Review: node tests/region-tags.js <scratch dir with bk/backup.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.click('[data-tab="recipes"]');
  for (const q of ['Egg Foo Young', 'Vegan Mapo Tofu', 'tatale', 'Roasted green beans', 'Ethiopian goman']) {
    await page.fill('#search', q); await page.waitForTimeout(400);
    await page.locator('#recipeList .card h4').first().click();
    console.log('button visible in Review:', await page.isVisible('#dRegion'));
    await page.click('#dRegion'); await page.waitForTimeout(200);
    console.log(`${q}:\n  ${await page.textContent('#dRegionNote')}\n  tags: ${await page.$$eval('#dTags .tag', (e) => e.map((x) => x.textContent.replace('✕', '').trim()).join(' | '))}`);
    if (q === 'tatale') await page.screenshot({ path: SP + '/region-review.png' });
    await page.click('#dRegion'); await page.waitForTimeout(100);
    if (q === 'Egg Foo Young') console.log('  second click:', (await page.textContent('#dRegionNote')).slice(0, 80));
    await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  }
  console.log('button outside Review visible:', await page.isVisible('#dRegion'));
  await page.reload(); await page.waitForTimeout(1500);
  console.log('saved after reload:', await page.evaluate(async () => (await MP_STORE.all('recipes')).find((r) => /Egg Foo Young/.test(r.title)).tags));
  console.log('errors:', errs); await b.close();
})();
