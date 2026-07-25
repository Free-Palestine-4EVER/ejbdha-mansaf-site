import { chromium } from 'playwright';
const b=await chromium.launch();
const p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})).newPage();
await p.goto('http://localhost:4331/ejbdha-mansaf-site/ar/',{waitUntil:'load'});
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
await p.waitForTimeout(1000);
console.log(await p.evaluate(()=>[...document.querySelectorAll('a[href],button')]
  .filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.height<44})
  .map(e=>`${(e.textContent||'').trim().slice(0,26)} [${e.className}] h=${Math.round(e.getBoundingClientRect().height)}`)));
await b.close();
