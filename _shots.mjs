import { chromium } from 'playwright';
const B='http://localhost:4331/ejbdha-mansaf-site';
const b=await chromium.launch();
const spots=[['hero',0],['pour',1],['about',1],['tray',1],['why',1],['says',1],['gallery',1],['find',1]];
for (const lang of ['ar','en']) {
  const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
  await p.goto(`${B}/${lang}/`,{waitUntil:'load'});
  await p.waitForTimeout(1600);
  await p.screenshot({path:`/tmp/s-${lang}-hero.png`});
  for (const id of ['pour','about','tray','why','says','gallery','find']) {
    await p.evaluate((i)=>{const e=document.getElementById(i);if(e)window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY - 20)},id);
    await p.waitForTimeout(1400);
    await p.screenshot({path:`/tmp/s-${lang}-${id}.png`});
  }
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await p.waitForTimeout(1200);
  await p.screenshot({path:`/tmp/s-${lang}-footer.png`});
}
await b.close(); console.log('shots done');
