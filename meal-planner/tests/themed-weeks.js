// Themed weeks file (Restore backup with kind: 'weeks') and the Plan tab panel, plus the
// one-time recipe-card fixes. node tests/themed-weeks.js <scratch dir> <backup.json> <weeks.json>
const { chromium } = require('playwright'); const [SP, BACKUP, FILE] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html');
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', BACKUP);
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  const fix = await page.evaluate(async () => {
    const rs = await MP_STORE.all('recipes');
    const ty = rs.find((r) => /Tom Yum/.test(r.title)); const bb = rs.find((r) => /Green Chile Bean Bake/.test(r.title));
    const bullets = rs.flatMap((r) => r.ingredients).filter((g) => !g.header && /^\s*[◦▪]/.test(g.raw));
    return { tomYumServings: ty.servings, garlic: JSON.stringify(ty.ingredients.find((g) => /garlic/.test(g.raw)).amounts), beanBakeOil: JSON.stringify(bb.ingredients.find((g) => /vegetable oil/.test(g.raw)).amounts),
      bulletLines: bullets.length, bulletNoAmount: bullets.filter((g) => !g.amounts.length).length, bigServings: rs.filter((r) => r.servings > 24).length };
  });
  console.log('fixes:', fix);
  await page.setInputFiles('#importData', FILE); await page.waitForTimeout(1500);
  console.log('status:', await page.textContent('#dataStatus'));
  await page.click('[data-tab="plan"]'); await page.waitForTimeout(800);
  const view = async () => page.evaluate(() => ({
    pick: document.querySelector('#weekPick').selectedOptions[0].textContent,
    ann: document.querySelector('.wk-ann').textContent.trim(),
    rows: document.querySelectorAll('.wk-day').length, annRow: document.querySelector('.wk-day.ann .wk-date')?.textContent,
    flags: document.querySelectorAll('.macro-flag').length, untagged: [...document.querySelectorAll('.wk-day .pill')].filter((p) => p.textContent === 'Untagged').length,
    total: document.querySelector('#weekView > p.small:last-of-type')?.textContent.trim().slice(0, 140),
  }));
  console.log('week shown first:', await view());
  await page.click('#weekNext'); await page.waitForTimeout(300);
  console.log('next:', (await view()).pick);
  await page.selectOption('#weekPick', '31'); await page.waitForTimeout(300);
  console.log('week 32:', await view());
  await page.screenshot({ path: SP + '/weeks-desktop.png', fullPage: false });
  const before = await page.evaluate(async () => (await MP_STORE.getKV('plan', [])).length);
  await page.click('#weekUse'); await page.waitForTimeout(200);
  console.log('first click:', await page.textContent('#weekUse'), '| plan still', await page.evaluate(async () => (await MP_STORE.getKV('plan', [])).length), '(was', before + ')');
  await page.click('#weekUse'); await page.waitForTimeout(800);
  console.log('after:', await page.textContent('#weekMsg'), '| plan', await page.evaluate(async () => (await MP_STORE.getKV('plan', [])).length), '|', (await page.textContent('#planSummary')).trim());
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="plan"]'); await page.waitForTimeout(600);
  console.log('after reload: weeks kept', await page.evaluate(async () => ((await MP_STORE.getKV('weeks', null)) || {}).weeks?.length), '| in plan marks', await page.$$eval('.wk-in', (e) => e.length));
  await page.setViewportSize({ width: 390, height: 900 }); await page.waitForTimeout(400);
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log('phone overflow px:', ov);
  await page.screenshot({ path: SP + '/weeks-phone.png' });
  console.log('errors:', errs); await b.close();
})();
