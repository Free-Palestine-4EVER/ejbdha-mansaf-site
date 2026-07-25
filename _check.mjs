import { chromium } from 'playwright';

const BASE = 'http://localhost:4331/ejbdha-mansaf-site';
const routes = ['/ar/', '/en/'];
const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1440, height: 900 },
];

let bad = 0;
const browser = await chromium.launch();

for (const vp of viewports) {
  for (const route of routes) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
    page.on('requestfailed', (r) => errs.push('reqfail: ' + r.url() + ' :: ' + (r.failure()?.errorText ?? '')));

    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.waitForTimeout(1200);

    // scroll the whole page in steps so every scroll-driven effect actually runs
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += Math.round(vp.height * 0.6)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(600);

    // check the pour dial actually resolved to the real numbers at the end of its scrub
    const pourTop = await page.evaluate(() => {
      const el = document.querySelector('[data-pour]');
      return el ? el.getBoundingClientRect().top + window.scrollY : -1;
    });
    await page.evaluate((y) => window.scrollTo(0, y), pourTop + vp.height * 2.6);
    await page.waitForTimeout(500);
    const dial = await page.evaluate(() => ({
      rating: document.querySelector('[data-rating]')?.textContent,
      count: document.querySelector('[data-count]')?.textContent,
      offset: document.querySelector('[data-arc]')?.style.strokeDashoffset,
    }));

    // horizontal overflow check
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

    console.log(`\n── ${vp.name} ${route} ──`);
    console.log('  pour dial:', JSON.stringify(dial));
    console.log('  h-overflow:', overflow, 'px');
    if (errs.length) { bad += errs.length; console.log('  ERRORS:\n' + errs.map((e) => '   ! ' + e).join('\n')); }
    else console.log('  console: clean');

    if (vp.name === 'desktop') {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(900);
      await page.screenshot({ path: `/tmp/shot-${route.replaceAll('/', '')}-hero.png` });
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(900);
      await page.screenshot({ path: `/tmp/shot-${route.replaceAll('/', '')}-full.png`, fullPage: false });
    }
    await ctx.close();
  }
}

await browser.close();
console.log(bad === 0 ? '\n✅ no runtime errors' : `\n❌ ${bad} problem(s)`);
process.exit(bad === 0 ? 0 : 1);
