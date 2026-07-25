import { chromium } from 'playwright';
const b=await chromium.launch();
const p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2})).newPage();
await p.goto('http://localhost:4331/ejbdha-mansaf-site/ar/',{waitUntil:'load'});
await p.waitForTimeout(1600);
await p.screenshot({path:'/tmp/m-hero.png'});
for (const id of ['tray','why','gallery','find']) {
  await p.evaluate(i=>{const e=document.getElementById(i);window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-10)},id);
  await p.waitForTimeout(1400);
  await p.screenshot({path:`/tmp/m-${id}.png`});
}
console.log('overflow', await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth));
await b.close();
