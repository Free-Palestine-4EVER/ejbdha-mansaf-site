import { chromium } from 'playwright';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const p=await ctx.newPage();
const errs=[];
p.on('pageerror',e=>errs.push('pageerror '+e.message));
p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
p.on('response',r=>{if(r.status()>=400)errs.push('http'+r.status()+' '+r.url())});
await p.goto('http://localhost:4331/ejbdha-mansaf-site/ar/',{waitUntil:'load'});
await p.waitForTimeout(1200);
// scroll fully so every effect runs under reduced motion
const h=await p.evaluate(()=>document.documentElement.scrollHeight);
for(let y=0;y<h;y+=500){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(90);}
await p.waitForTimeout(800);
console.log('reduced-motion:', await p.evaluate(()=>({
  pourRating: document.querySelector('[data-rating]')?.textContent,
  pourCount: document.querySelector('[data-count]')?.textContent,
  whyRating: document.querySelector('[data-count-to="4.8"]')?.textContent,
  whyCount: document.querySelector('[data-count-to="1758"]')?.textContent,
  heroVisible: getComputedStyle(document.querySelector('.hero__big')).opacity,
  galleryLit: document.querySelectorAll('.gl__cell.is-lit').length,
  revealsIn: document.querySelectorAll('.rv.is-in').length,
  revealsTotal: document.querySelectorAll('.rv').length,
})));
console.log(errs.length?errs.join('\n'):'clean');
await p.screenshot({path:'/tmp/rm-bottom.png'});
await b.close();
