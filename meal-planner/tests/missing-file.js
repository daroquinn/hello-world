// Missing-from-folder warning only without a saved copy: node tests/missing-file.js <scratch dir> (needs http server on :8765)
const { chromium } = require('playwright'); const SP = process.argv[2];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@4\.10\.38\/build\/(.*)$/, (r) => r.fulfill({ path: SP + '/node_modules/pdfjs-dist/build/' + r.request().url().split('/build/')[1], contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await ctx.route(/\/__pdfs\/(.*)$/, (r) => r.fulfill({ path: SP + '/pdfs/' + decodeURIComponent(r.request().url().split('/__pdfs/')[1]), contentType: 'application/pdf' }));
  await page.addInitScript(() => {
    window.__files = ['e063f406-Pea-tofu_soup.pdf', 'aa7ece50-Palak_khichdi.pdf', '1f8b9bf5-Cauliflower_Cheese_Pasta.pdf'];
    const fileH = (n) => ({ kind: 'file', getFile: async () => new File([await (await fetch('/__pdfs/' + encodeURIComponent(n))).blob()], n, { type: 'application/pdf' }) });
    const dir = { kind: 'directory', name: 'Recipes', async *entries() { for (const f of window.__files) yield [f, fileH(f)]; }, queryPermission: async () => 'granted', requestPermission: async () => 'granted' };
    window.showDirectoryPicker = async () => dir;
  });
  await page.goto('http://localhost:8765/index.html');
  await page.evaluate(async () => { for (const r of await MP_STORE.all('recipes')) await MP_STORE.del('recipes', r.id); for (const f of await MP_STORE.all('files')) await MP_STORE.del('files', f.id); await MP_STORE.setKV('folderHandle', null); await MP_STORE.setKV('backupHandle', null); try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.click('#pickFolder'); await page.waitForFunction(() => /Checked Recipes/.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 60000 });
  console.log('scan 1:', await page.textContent('#uploadStatus'));
  // remove Palak khichdi from the folder
  await page.evaluate(() => { window.__files = window.__files.filter((f) => !f.startsWith('aa7e')); });
  await page.click('#scanFolder'); await page.waitForTimeout(800);
  console.log('scan 2 (khichdi removed from folder):', await page.textContent('#uploadStatus'));
  console.log('  cards with a missing-file warning:', await page.locator('.card', { hasText: 'original file missing' }).count());
  const kh = page.locator('.card', { hasText: 'Palak' });
  await kh.locator('h4').click();
  const [pop] = await Promise.all([page.waitForEvent('popup'), page.click('#dViewPdf')]); await pop.waitForSelector('#pages img', { timeout: 30000 });
  console.log('  its original still opens:', await pop.title(), (await pop.locator('#pages img').count()) + ' page(s)');
  await pop.close(); await page.keyboard.press('Escape');
  // now also lose the planner's saved copy (as with a recipe restored from the old copy-and-paste backup)
  await page.evaluate(async () => { const r = (await MP_STORE.all('recipes')).find((x) => /Palak/.test(x.title)); await MP_STORE.del('files', r.id); });
  await page.reload(); await page.waitForTimeout(500);
  await page.evaluate(() => { window.__files = window.__files.filter((f) => !f.startsWith('aa7e')); });
  await page.click('#pickFolder'); await page.waitForTimeout(1200);
  console.log('scan 3 (no saved copy either):', await page.textContent('#uploadStatus'));
  console.log('  cards with a missing-file warning:', await page.locator('.card', { hasText: 'original file missing' }).locator('h4').allTextContents());
  console.log('errors', errs); await b.close();
})();
