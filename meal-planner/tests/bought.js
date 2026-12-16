// Bought without a plan (Plan tab): node tests/bought.js <scratch dir with bk2/backup.json>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  // start from an empty plan
  await page.evaluate(async () => { for (const k of ['plan', 'bought']) await MP_STORE.setKV(k, []); });
  await page.reload(); await page.waitForTimeout(1500);
  await page.click('[data-tab="plan"]');
  console.log('empty:', (await page.textContent('#suggestions')).trim().slice(0, 90));
  const add = async (name, qty, unit) => {
    await page.fill('#boughtItem', name); await page.dispatchEvent('#boughtItem', 'input');
    console.log(`  units for ${name}:`, await page.$$eval('#boughtUnit option', (o) => o.map((x) => x.textContent).join(' | ')));
    await page.fill('#boughtQty', String(qty)); if (unit) await page.selectOption('#boughtUnit', { label: unit });
    await page.press('#boughtQty', 'Enter'); await page.waitForTimeout(300);
    console.log('  note:', await page.textContent('#boughtNote'));
  };
  await add('Kale', 2, null);
  await add('Tomatoes', 2, 'lb');
  await add('Zucchini', 3, null);
  await add('nonsense thing', 1, null);
  console.log('bought chips:', await page.$$eval('#boughtList .chip', (e) => e.map((x) => x.textContent.replace('✕', '').trim())));
  const titles = async () => page.$$eval('#suggestions .sugg', (e) => e.map((x) => x.querySelector('h4').textContent + ' — ' + x.querySelector('.uses').textContent.trim()));
  const t1 = await titles(); console.log('suggestions with empty plan:', t1);
  await page.screenshot({ path: SP + '/bought-plan.png', fullPage: false });
  // plan the top suggestion: the bought food should come off the shopping list
  await page.locator('#suggestions [data-plan]').first().click(); await page.waitForTimeout(400);
  console.log('summary:', await page.textContent('#planSummary'));
  console.log('bought chips after planning:', await page.$$eval('#boughtList .chip', (e) => e.map((x) => x.textContent.replace('✕', '').trim())));
  await page.click('[data-tab="list"]'); await page.waitForTimeout(300);
  console.log('list sections:', await page.$$eval('#shoppingList .section h3', (e) => e.map((x) => x.textContent)));
  console.log('bought rows:', await page.$$eval('#shoppingList tr', (rows) => rows.filter((r) => /already bought/.test(r.textContent)).map((r) => r.querySelector('.iname').textContent + ': ' + r.querySelector('.c-buy').textContent.trim())));
  // persist, then remove one
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="plan"]');
  console.log('after reload:', await page.$$eval('#boughtList .chip', (e) => e.length));
  await page.locator('#boughtList [data-unbuy]').nth(1).click(); await page.waitForTimeout(300);
  console.log('after removing one:', await page.$$eval('#boughtList .chip', (e) => e.map((x) => x.textContent.replace('✕', '').trim().split(':')[0])));
  for (const w of [375]) { await page.setViewportSize({ width: w, height: 800 }); await page.waitForTimeout(200);
    console.log(`overflow at ${w}px:`, await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
    await page.locator('#boughtForm').screenshot({ path: SP + `/bought-form-${w}.png` }); }
  console.log('errors:', errs); await b.close();
})();
