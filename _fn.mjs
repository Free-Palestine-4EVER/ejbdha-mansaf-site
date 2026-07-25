import { chromium } from 'playwright';
const B='http://localhost:4331/ejbdha-mansaf-site';
const b=await chromium.launch();

// 1. language toggle + persistence
let ctx=await b.newContext({viewport:{width:1440,height:900}});
let p=await ctx.newPage();
await p.goto(`${B}/ar/`,{waitUntil:'load'});
await p.click('[data-langswitch]');
await p.waitForLoadState('load');
console.log('after toggle ->', new URL(p.url()).pathname, '| html lang/dir:', await p.evaluate(()=>[document.documentElement.lang,document.documentElement.dir].join('/')));
console.log('stored:', await p.evaluate(()=>localStorage.getItem('ejbdha-lang')));
await p.goto(`${B}/`,{waitUntil:'load'});
await p.waitForTimeout(500);
console.log('root redirect honours memory ->', new URL(p.url()).pathname);
await ctx.close();

// 2. lightbox
ctx=await b.newContext({viewport:{width:1440,height:900}}); p=await ctx.newPage();
await p.goto(`${B}/en/`,{waitUntil:'load'});
await p.evaluate(()=>document.getElementById('gallery').scrollIntoView());
await p.waitForTimeout(1200);
await p.click('[data-gl-tile]');
await p.waitForTimeout(500);
console.log('lightbox open:', await p.evaluate(()=>document.querySelector('[data-lb]')?.open), '| img in stage:', await p.evaluate(()=>!!document.querySelector('[data-lb-stage] img')));
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
await p.click('[data-lb-close]'); await p.waitForTimeout(300);
console.log('lightbox closed:', await p.evaluate(()=>document.querySelector('[data-lb]')?.open));
await ctx.close();

// 3. no-JS: all content must still be present and visible
ctx=await b.newContext({javaScriptEnabled:false,viewport:{width:1440,height:900}}); p=await ctx.newPage();
await p.goto(`${B}/ar/`,{waitUntil:'load'});
console.log('no-JS visible sections:', await p.evaluate(()=>['pour','about','tray','why','says','gallery','find'].filter(i=>{const e=document.getElementById(i);return e && e.getBoundingClientRect().height>100}).join(',')));
console.log('no-JS hero opacity:', await p.evaluate(()=>getComputedStyle(document.querySelector('.hero__big')).opacity),
            '| gallery cell opacity:', await p.evaluate(()=>getComputedStyle(document.querySelector('.gl__cell')).opacity),
            '| reveal opacity:', await p.evaluate(()=>getComputedStyle(document.querySelector('.rv')).opacity));
// 4. tap targets
console.log('tap targets < 44px:', await p.evaluate(()=>[...document.querySelectorAll('a[href],button')].filter(e=>{const r=e.getBoundingClientRect();return r.height>0&&r.height<44&&!e.closest('.sy__link,.tr__row')}).map(e=>(e.textContent||'').trim().slice(0,24)+':'+Math.round(e.getBoundingClientRect().height)).join(' | ')||'none'));
await b.close();
