// Recipe-file import (Restore backup with kind: 'recipes'): node tests/recipe-file.js <scratch dir> <recipe file>
const { chromium } = require('playwright'); const [SP, FILE] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  const before = await page.evaluate(async () => ({ n: (await MP_STORE.all('recipes')).length, plan: (await MP_STORE.getKV('plan', [])).length, custom: (await MP_STORE.getKV('custom', [])).length }));
  await page.setInputFiles('#importData', FILE); await page.waitForTimeout(1500);
  console.log('status:', await page.textContent('#dataStatus'));
  const after = await page.evaluate(async () => ({ n: (await MP_STORE.all('recipes')).length, plan: (await MP_STORE.getKV('plan', [])).length, custom: (await MP_STORE.getKV('custom', [])).length }));
  console.log('before', before, 'after', after);
  await page.setInputFiles('#importData', FILE); await page.waitForTimeout(1200);
  console.log('again:', await page.textContent('#dataStatus'));
  await page.click('[data-tab="recipes"]'); await page.fill('#search', 'no salt'); await page.waitForTimeout(500);
  console.log('search "no salt":', await page.textContent('#recipeCount'));
  await page.fill('#search', 'Cajun spice mix'); await page.waitForTimeout(400);
  await page.locator('#recipeList .card h4').first().click(); await page.waitForTimeout(300);
  console.log('Cajun lines:', await page.$$eval('#dIngredients tr', (rows) => rows.map((r) => { const i = r.querySelector('input.raw'); const s = r.querySelector('select'); return i ? `${i.value} → ${s && s.selectedOptions[0] ? s.selectedOptions[0].textContent : '?'}` : ''; }).filter(Boolean)));
  console.log('tags:', await page.$$eval('#dTags .tag', (e) => e.map((x) => x.textContent.replace('✕', '').trim())));
  await page.screenshot({ path: SP + '/mix-review.png' });
  await page.keyboard.press('Escape');
  // add Ranch + Za'atar to plan and price them
  await page.evaluate(async () => { await MP_STORE.setKV('plan', [{ recipeId: 'nosalt-mix-ranch', scale: 1 }, { recipeId: 'nosalt-mix-zaatar-without-hyssop', scale: 1 }]); });
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="list"]'); await page.waitForTimeout(500);
  console.log('list:', await page.$$eval('#shoppingList tr', (rows) => rows.slice(0).map((r) => { const n = r.querySelector('.iname'); const c = r.querySelector('.c-est'); return n ? `${n.textContent}: ${r.querySelector('.c-buy').textContent.trim()} ${c ? c.textContent : ''}` : null; }).filter(Boolean)));
  console.log('total:', await page.textContent('.list-total'));
  await page.click('[data-tab="needs"]'); await page.waitForTimeout(500);
  console.log('needs mentions lovage:', /lovage/i.test(await page.textContent('#tab-needs')));
  console.log('errors:', errs); await b.close();
})();
