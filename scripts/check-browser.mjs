import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const origin = new URL(process.argv[2] || 'http://127.0.0.1:4173/');
const output = path.resolve(process.argv[3] || 'browser-screenshots');
await mkdir(output,{recursive:true});
const browser = await chromium.launch({headless:true});

async function ready(page,url){
 const response=await page.goto(url,{waitUntil:'load'});
 assert.ok(response?.ok(),'Failed page: '+url);
 await page.locator('main').waitFor();
 await page.evaluate(async()=>{
  await document.fonts.ready;
  for(const image of document.images)image.loading='eager';
  await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));
 });
}
async function inspect(page,label){
 const stats=await page.evaluate(()=>{
  const failed=[...document.images].filter(img=>!img.complete||img.naturalWidth===0).map(img=>img.getAttribute('src'));
  return {viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth,failed,heading:document.querySelector('main h1')?.textContent?.trim(),pending:document.querySelectorAll('[data-reveal-state]').length};
 });
 // Capture even when an assertion fails, for diagnosis rather than claiming visual approval.
 await page.screenshot({path:path.join(output,label+'.png'),fullPage:true,animations:'disabled'});
 assert.ok(stats.heading,label+': missing main heading');
 assert.ok(stats.document<=stats.viewport+2,label+': horizontal overflow '+JSON.stringify(stats));
 assert.deepEqual(stats.failed,[],label+': broken images');
 assert.equal(stats.pending,0,label+': reduced-motion reveal should not hide content');
 console.log('OK '+label+' '+stats.viewport+'px');
}
try{
 for(const width of [390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',isMobile:false,hasTouch:width<820,deviceScaleFactor:1});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  try{
   await ready(page,origin.href);
   await inspect(page,'home-fa-'+width);
   assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
   const cover=page.locator('#websites .website-image').first();
   const href=await cover.getAttribute('href');
   assert.ok(href&&href.includes('/projects/'),'Project cover must navigate directly');
   assert.equal(await cover.getAttribute('data-fancybox'),null);
   if(width<=768){
    const toggle=page.locator('.site-header .menu-toggle');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    assert.ok(await page.locator('#primary-nav').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    assert.ok(await toggle.evaluate(el=>document.activeElement===el),'Escape should restore focus');
    await toggle.click();
    // The dropdown may cover the heading; click the visible page below the menu.
    await page.mouse.click(10,850);
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   }
   await cover.click();
   await page.waitForURL(new URL(href,origin).href);
   await inspect(page,'project-fa-'+width);
   await ready(page,new URL('services/',origin).href);
   await inspect(page,'services-fa-'+width);
   await ready(page,origin.href);
   await page.locator('.site-header .language').click();
   await page.waitForFunction(()=>document.documentElement.dir==='ltr'&&document.documentElement.lang==='en');
   await inspect(page,'home-en-'+width);
   assert.deepEqual(errors,[],width+': browser runtime errors');
  }finally{await context.close();}
 }
}finally{await browser.close();}
