// Spice-mix notes in the recipe view. Usage: node tests/mix-notes.js <out-dir> <backup.json> <spice-mix recipe file>
const { chromium } = require('playwright'); const path = require('path');
const [SP, BACKUP, MIXES] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1200, height: 1000 } });
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await page.waitForTimeout(1200);
  await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', BACKUP);
  await page.waitForFunction(() => /^Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.setInputFiles('#importData', MIXES); await page.waitForTimeout(1500);
  console.log('mixes:', (await page.textContent('#dataStatus')).slice(0, 120));
  const open = async (re) => {
    const rid = await page.evaluate(async (src) => (await MP_STORE.all('recipes')).find((r) => new RegExp(src).test(r.title)).id, re);
    await page.evaluate((x) => { const el = document.createElement('button'); el.dataset.open = x; document.body.appendChild(el); el.click(); el.remove(); }, rid);
    await page.waitForTimeout(300);
    return (await page.isVisible('#dMixNote')) ? (await page.textContent('#dMixNote')).replace(/\s+/g, ' ').trim() : '(no note)';
  };
  await page.click('[data-tab="recipes"]'); await page.waitForTimeout(500);
  console.log('Tomato Sauce:', await open('^Tomato Sauce'));
  await page.screenshot({ path: SP + '/mix-note.png', clip: { x: 0, y: 0, width: 1200, height: 520 } });
  await page.click('#dMixNote [data-open]'); await page.waitForTimeout(300);
  console.log('→ switched to:', await page.inputValue('#dTitle'), '| dialogs open:', await page.$$eval('dialog[open]', (d) => d.length));
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  console.log('Italian ricotta cookies:', await open('^Italian ricotta cookies'));
  await page.keyboard.press('Escape');
  console.log('Pumpkin Pie Milkshake:', await open('^Pumpkin Pie Milkshake'));
  await page.keyboard.press('Escape');
  console.log('A spice mix itself:', await open('^Tomato sauce herb mix'));
  await page.keyboard.press('Escape');
  console.log('Easy Jerk:', await open('Jerk Spiced Tofu'));
  // Adding bay leaf to the recipe takes it off the list.
  await page.keyboard.press('Escape');
  await page.evaluate(async () => { const r = (await MP_STORE.all('recipes')).find((x) => /^Tomato Sauce/.test(x.title)); r.ingredients.push({ raw: '2 bay leaves', name: 'bay leaves', amounts: [] }); await MP_STORE.put('recipes', r); });
  await page.reload(); await page.waitForTimeout(1500); await page.click('[data-tab="recipes"]');
  console.log('after adding bay leaves:', await open('^Tomato Sauce'));
  await page.setViewportSize({ width: 390, height: 860 }); await page.waitForTimeout(300);
  console.log('phone overflow in dialog:', await page.evaluate(() => { const d = document.querySelector('#recipeDialog'); return d.scrollWidth - d.clientWidth; }));
  await page.screenshot({ path: SP + '/mix-note-phone.png' });
  console.log('errors:', errs); await b.close();
})();
