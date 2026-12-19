// Upload PDFs through the app, serving pdf.js locally (the sandbox can't reach the CDN):
// node tests/upload-pdfs.js <scratch dir with bk2/backup.json> <folder of PDFs> <pdfjs-dist/build dir>
const { chromium } = require('playwright'); const fs = require('fs');
const [SP, DIR, PD] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.route('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/*', (r) => r.fulfill({ path: PD + '/' + r.request().url().split('/').pop(), contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('file:///home/user/hello-world/meal-planner/index.html'); await page.click('[data-tab="prices"]');
  await page.setInputFiles('#importData', SP + '/bk2/backup.json');
  await page.waitForFunction(() => /Restored/.test(document.querySelector('#dataStatus').textContent), null, { timeout: 120000 });
  await page.waitForTimeout(800);
  const junk = await page.evaluate(async () => { let hidden = 0, left = 0; for (const r of await MP_STORE.all('recipes')) for (const g of r.ingredients) { if (!g.header && MP_PARSE.isPrintChromeText(g.raw)) g.removed ? hidden++ : left++; } return { hidden, left }; });
  console.log('print lines in old recipes:', junk);
  await page.reload(); await page.waitForTimeout(2500);
  console.log('New Baguette authors after reload:', await page.evaluate(async () => (await MP_STORE.all('recipes')).filter((r) => /new\s*baguette/i.test((r.text || '') + r.filename)).map((r) => r.author).join(', ')));
  await page.click('[data-tab="recipes"]');
  const before = await page.evaluate(async () => (await MP_STORE.all('recipes')).length);
  await page.setInputFiles('#fileInput', fs.readdirSync(DIR).filter((f) => /\.pdf$/i.test(f)).map((f) => DIR + '/' + f));
  await page.waitForFunction(() => /added|no new/i.test(document.querySelector('#uploadStatus').textContent), null, { timeout: 180000 });
  console.log('status:', await page.textContent('#uploadStatus'));
  const out = await page.evaluate(async (n) => { const all = (await MP_STORE.all('recipes')).sort((a, b) => b.addedAt - a.addedAt); return all.slice(0, all.length - n).map((r) => `${r.title} | by ${r.author} | serves ${r.servings} | ${r.ingredients.filter((g) => !g.header && !g.removed).length} ingredients`); }, before);
  console.log(out.join('\n'));
  console.log('errors:', errs); await b.close();
})();
