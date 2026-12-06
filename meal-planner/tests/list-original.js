// Shopping list -> original file links: node tests/list-original.js <scratch dir with pdfs/ and node_modules/pdfjs-dist>
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.addInitScript(() => { const o = window.open; window.open = (...a) => (window.__blockPopups ? null : o.apply(window, a)); });
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const k of ['plan', 'custom']) await MP_STORE.setKV(k, []); await MP_STORE.setKV('overrides', {}); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.setInputFiles('#fileInput', [SP + '/pdfs/c93dd29c-Baked_beetroot_spice.pdf', SP + '/pdfs/e063f406-Pea-tofu_soup.pdf']);
  await page.waitForFunction(() => /Added/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 60000 });
  // a recipe with no stored file (as after restoring a backup)
  await page.evaluate(async () => { await MP_STORE.put('recipes', { id: 'nofile', title: 'Beet salad (from backup)', filename: 'beet-salad.pdf', size: 1, addedAt: 1, text: '', author: null, temp: null, ingredients: [{ raw: '3 medium beets, roasted', amounts: [{ qty: 3, unit: 'each' }], name: 'beets', matchText: 'beets' }] }); });
  await page.reload();
  for (const c of ['Baked beetroot', 'Pea-tofu', 'Beet salad']) await page.locator('.card', { hasText: c }).locator('[data-plan]').click();
  await page.click('.tabs [data-tab=list]');
  const row = (name) => page.locator('#shoppingList tr', { has: page.locator('.iname', { hasText: name }) });
  console.log('Beets links:', await row('Beets').locator('[data-orig]').allTextContents());
  console.log('Garlic links:', await row('Garlic').locator('[data-orig]').allTextContents());
  const [pop] = await Promise.all([page.waitForEvent('popup'), row('Beets').locator('[data-orig]', { hasText: 'Baked beetroot' }).click()]);
  await pop.waitForSelector('#pages img', { timeout: 30000 });
  console.log('window:', await pop.title(), '| header hint:', await pop.textContent('header .hint'), '| pages:', await pop.locator('#pages img').count(), '| status:', await page.textContent('#listStatus'));
  await pop.setViewportSize({ width: 760, height: 560 }); await pop.screenshot({ path: SP + '/listorig-window.png' });
  // a second link reuses the window and shows the other recipe
  await row('Garlic').locator('[data-orig]', { hasText: 'Pea-tofu' }).click();
  await pop.waitForFunction(() => /Pea-tofu/.test(document.title), null, { timeout: 10000 });
  console.log('same window now:', await pop.title(), '| hint:', await pop.textContent('header .hint'));
  // no stored file
  await row('Beets').locator('[data-orig]', { hasText: 'Beet salad' }).click(); await page.waitForTimeout(300);
  console.log('no file:', (await page.textContent('#listStatus')).replace(/\s+/g, ' '));
  // pop-ups blocked -> Review opens with the original below
  await page.evaluate(() => { window.__blockPopups = true; });
  await row('Beets').locator('[data-orig]', { hasText: 'Baked beetroot' }).click();
  await page.waitForSelector('#dPdf canvas', { timeout: 30000 });
  console.log('blocked -> Review open:', await page.$eval('#recipeDialog', (d) => d.open), '| title:', await page.inputValue('#dTitle'), '| note:', (await page.textContent('#dPdf p')).slice(0, 60));
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 800 }); await page.waitForTimeout(200);
  console.log('phone overflow:', await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  await page.screenshot({ path: SP + '/listorig-phone.png' });
  await page.setViewportSize({ width: 1200, height: 900 }); await page.screenshot({ path: SP + '/listorig-list.png' });
  console.log('errors', errs); await b.close();
})();
