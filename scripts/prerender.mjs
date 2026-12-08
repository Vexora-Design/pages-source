import { build } from 'vite';
import { mkdtemp, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import { projects, isIndexableProject } from '../src/portfolio.js';
import { getProjectImages } from '../src/gallery.js';
import { iconMarkup, highlightIcon } from '../src/brand-icons.js';
import { renderServicesPage } from './services-page.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.resolve(root,process.argv[2]||'dist');
const origin='https://vexorastudio.ir';
const base=(process.env.VEXORA_BASE_PATH||'/').replace(/\/?$/,'/');
if(!base.startsWith('/')||base.startsWith('//'))throw Error('Prerender requires an absolute pathname base');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(lang,id)=>base+(lang==='en'?'en/':'')+'projects/'+id+'/';
const localized=(lang,fa,en)=>lang==='fa'?fa:en;
const home=await readFile(path.join(out,'index.html'),'utf8');
const cssLinks=[...home.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/g)].map(m=>m[0]).join('\n');
const motionScripts=[...home.matchAll(/<script\b(?=[^>]*type=["']module["'])(?=[^>]*src=)[^>]*><\/script>/g)].map(m=>m[0]).join('\n');
assert.ok(motionScripts,'Missing client entry for project motion');
const tmp=await mkdtemp(path.join(root,'.prerender-'));
try {
 await build({root,base,build:{ssr:'src/entry-server.jsx',outDir:tmp,emptyOutDir:true,copyPublicDir:false,rollupOptions:{output:{entryFileNames:'entry-server.mjs'}}}});
 const {renderHome}=await import(pathToFileURL(path.join(tmp,'entry-server.mjs')).href);
 const html=renderHome();
 assert.ok(html.includes('id="websites"')&&html.includes('id="software"')&&html.includes('id="renders"'));
 assert.ok(home.includes('<div id="root"></div>'),'Expected empty root in built index');
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'VEXORA Design',url:origin+'/',description:'Independent design and development studio'}).replace(/</g,'\\u003c');
 const homepage=home.replace('<div id="root"></div>','<div id="root">'+html+'</div>').replace('</head>','<link rel="canonical" href="'+origin+'/"><meta property="og:url" content="'+origin+'/"><script type="application/ld+json">'+schema+'</script></head>');
 await writeFile(path.join(out,'index.html'),homepage);
 const indexed=[origin+'/'];
 for(const lang of ['fa','en']){
  const prefix=lang==='en'?'en/':'';
  const dir=path.join(out,prefix,'services');
  await mkdir(dir,{recursive:true});
  await writeFile(path.join(dir,'index.html'),renderServicesPage({lang,base,origin,cssLinks,motionScripts,projects,esc}));
  indexed.push(origin+'/'+prefix+'services/');
 }
 for(const p of projects)for(const lang of ['fa','en']){
  const route=url(lang,p.id), canonical=origin+(lang==='en'?'/en':'')+'/projects/'+p.id+'/';
  const title=p.name+' | VEXORA Design', desc=p.description[lang], images=getProjectImages(p);
  const approved=isIndexableProject(p);
  const dir=path.join(out,lang==='en'?'en':'','projects',p.id);
  const section=p.kind==='software'?'software':'websites';
  const type=localized(lang,p.kind==='software'?'پروژه نرم‌افزاری':p.url?'وب‌سایت تجاری':'طرح مفهومی وب‌سایت',p.kind==='software'?'Software project':p.url?'Commercial website':'Website design concept');
  const previous=localized(lang,'تصویر قبلی','Previous image'),next=localized(lang,'تصویر بعدی','Next image');
  const controls=images.length>1?'<div class="carousel-controls"><button type="button" data-carousel-prev aria-label="'+previous+'">‹</button><span data-carousel-count dir="ltr"></span><button type="button" data-carousel-next aria-label="'+next+'">›</button></div>':'';
  const media=images.length?'<div class="portfolio-carousel case-carousel" data-carousel>'+controls+'<div class="carousel-viewport" data-carousel-viewport data-lenis-prevent tabindex="0" aria-label="'+localized(lang,'تصاویر پروژه','Project images')+'"><div class="case-media carousel-track" data-carousel-track>'+images.map((im,i)=>'<figure data-slide><a href="'+esc(base+im.image)+'" data-fancybox="case-'+esc(p.id)+'" data-caption="'+esc(im.alt[lang])+'" data-thumb-src="'+esc(base+im.image)+'"><img src="'+esc(base+im.image)+'" alt="'+esc(im.alt[lang])+'" loading="'+(i===0?'eager':'lazy')+'"></a><figcaption>'+esc(im.alt[lang])+'</figcaption></figure>').join('')+'</div></div><div class="carousel-dots" data-carousel-dots role="group" aria-label="'+localized(lang,'انتخاب اسلاید','Choose slide')+'"></div></div>':'<div class="case-empty">'+localized(lang,'تصاویر واقعی پروژه پس از آماده‌سازی اضافه می‌شوند.','Project screenshots will be added when ready.')+'</div>';
  const highlights=p.highlights?.length?p.highlights.map(h=>({title:h.title[lang],desc:h.description[lang]})):(p.details?.[lang]||[]).map(title=>({title,desc:''}));
  const details=highlights.length?'<section class="case-detail"><h2>'+localized(lang,'نکات کلیدی و دامنه پروژه','Key project capabilities & scope')+'</h2><div class="case-highlights">'+highlights.map((h,i)=>'<article class="case-highlight"><div class="highlight-marker"><span class="icon-chip">'+iconMarkup(highlightIcon(p.id,i))+'</span><span class="service-index" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span></div><h3>'+esc(h.title)+'</h3>'+(h.desc?'<p>'+esc(h.desc)+'</p>':'')+'</article>').join('')+'</div></section>':'';
  const links=p.url&&/^https?:\/\//.test(p.url)?'<a href="'+esc(p.url)+'" rel="noopener noreferrer">'+localized(lang,'مشاهده سایت','Visit website')+'</a>':'';
  const alternate=['fa','en'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+(l==='en'?'/en':'')+'/projects/'+p.id+'/">').join('');
  const page='<!doctype html><html lang="'+lang+'" dir="'+(lang==='fa'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><meta name="robots" content="'+(approved?'index,follow':'noindex,follow')+'"><link rel="canonical" href="'+canonical+'">'+alternate+'<meta property="og:type" content="website"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+canonical+'"><link rel="icon" href="'+esc(base+'favicon.svg')+'">'+cssLinks+motionScripts+'</head><body data-language="'+lang+'"><header class="case-header"><nav class="wrap case-nav"><a class="brand" href="'+esc(base)+'">VEXORA.</a><a href="'+esc(base+'#'+section)+'">'+localized(lang,'بازگشت به نمونه‌کارها','Back to projects')+'</a><a href="'+esc(url(lang==='fa'?'en':'fa',p.id))+'" hreflang="'+(lang==='fa'?'en':'fa')+'">'+localized(lang,'English','فارسی')+'</a><a class="header-cta" href="'+esc(base+'#contact')+'">'+localized(lang,'همکاری','Contact')+'</a></nav></header><main class="wrap case-main"><div class="case-intro"><span class="case-label">'+type+'</span><h1 dir="ltr">'+esc(p.name)+'</h1><p>'+esc(desc)+'</p></div>'+details+media+'<div class="case-links">'+links+'<a href="'+esc(base+(lang==='en'?'en/':'')+'services/')+'">'+localized(lang,'خدمات وکسورا','Vexora services')+'</a><a href="'+esc(base+'#contact')+'">'+localized(lang,'شروع همکاری','Start a project')+'</a></div></main><footer class="wrap footer case-footer"><a href="'+esc(base)+'">VEXORA Design</a><a href="'+esc(base+'#'+section)+'">'+localized(lang,'همه نمونه‌کارها','All projects')+'</a></footer></body></html>';
  await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),page);
  if(approved)indexed.push(canonical);
 }
 await writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+indexed.map(u=>'<url><loc>'+esc(u)+'</loc></url>').join('')+'</urlset>\n');
 await writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
 console.log('Prerendered homepage and '+projects.length*2+' bilingual project pages; '+indexed.length+' indexable URLs.');
}finally{await rm(tmp,{recursive:true,force:true})}
