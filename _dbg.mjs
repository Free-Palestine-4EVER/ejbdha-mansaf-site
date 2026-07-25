import { chromium } from 'playwright';
const b=await chromium.launch();
const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.goto('http://localhost:4331/ejbdha-mansaf-site/ar/',{waitUntil:'load'});
await p.evaluate(()=>{const e=document.getElementById('gallery');window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-20)});
await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>{
  const g=document.querySelector('[data-gl-grid]');
  const cells=[...g.querySelectorAll('.gl__cell')];
  const r=g.getBoundingClientRect();
  return {gridRect:[r.top|0,r.height|0,r.width|0], n:cells.length,
    first: cells.slice(0,3).map(c=>({op:getComputedStyle(c).opacity, lit:c.classList.contains('is-lit'), h:c.getBoundingClientRect().height|0, w:c.getBoundingClientRect().width|0, inline:c.style.cssText}))};
}));
await b.close();
