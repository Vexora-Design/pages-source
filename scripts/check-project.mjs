import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { websites, software, projects, isIndexableProject, renders } from '../src/portfolio.js';
import {services,serviceCopy} from '../src/services.js';
import {serviceVisuals,visualCopy} from '../src/service-visuals.js';
import {iconMarkup,reasonIcons,processIcons} from '../src/brand-icons.js';
import {renderServicesPage} from './services-page.mjs';
import { getProjectImages, moveGalleryIndex } from '../src/gallery.js';
import assert from 'node:assert/strict';
import {orderRevealItems,revealDelay} from '../src/reveal-order.js';
const root=path.resolve(import.meta.dirname,'..');
const files=['src/App.jsx','src/styles.css','src/main.jsx','src/portfolio.js','src/portfolio-actual.js','src/services.js','src/service-visuals.js','src/brand-icons.js','src/carousel.js','scripts/services-page.mjs','src/gallery.js','src/motion.js','src/reveal.js','src/reveal-order.js','src/components/reactbits/SpotlightCard.jsx','src/components/reactbits/Magnet.jsx','src/components/reactbits/GradientText.jsx','src/components/reactbits/SideRays.jsx','src/fancybox.js','src/entry-server.jsx','scripts/prerender.mjs','public/assets/hero-ceramics.webp','scripts/build.mjs','vexora.config.json',...projects.flatMap(getProjectImages).map(x=>'public/'+x.image),...renders.flatMap(x=>[x.image,x.thumbnail].filter(Boolean).map(y=>'public/'+y))];
let pass=true;
for(const file of files){const ok=existsSync(path.join(root,file));console.log((ok?'OK':'MISSING')+' '+file);pass&&=ok;}
const app=readFileSync(path.join(root,'src/App.jsx'),'utf8');
for(const marker of ['vexora_lang','id="websites"','id="renders"','id="contact"','data-fancybox']){const ok=app.includes(marker);console.log((ok?'OK':'MISSING')+' '+marker);pass&&=ok;}
if(websites.length<4||new Set(websites.map(x=>x.id)).size!==websites.length||new Set(renders.map(x=>x.id)).size!==renders.length){console.error('Portfolio entries invalid');pass=false;}
if(!readFileSync(path.join(root,'index.html'),'utf8').includes('lang="fa"'))pass=false;
if(!readFileSync(path.join(root,'src/styles.css'),'utf8').includes('prefers-reduced-motion'))pass=false;
assert.equal(moveGalleryIndex(0,-1,3),2);
assert.equal(moveGalleryIndex(2,1,3),0);
assert.equal(moveGalleryIndex(0,1,0),0);
assert.equal(getProjectImages({id:'demo',image:null}).length,0);
assert.equal(getProjectImages({id:'demo',name:'Demo',image:'cover.webp',alt:{fa:'a',en:'a'},images:[{image:'cover.webp'},{image:'mobile.webp'}]}).length,2);
for(const entry of [...websites.flatMap(getProjectImages),...renders]){assert.ok(entry.alt?.fa?.trim()&&entry.alt?.en?.trim(),'Missing bilingual image alt: '+entry.id);}
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
assert.ok(projects.every(p=>/^[a-z0-9-]+$/.test(p.id)));
assert.ok(software.length>=3);
assert.equal(isIndexableProject({reviewed:true,image:null}),false);
assert.equal(isIndexableProject({reviewed:true,image:'a.webp'}),true);
const motion=readFileSync(path.join(root,'src/motion.js'),'utf8');
for(const marker of ['initReveal','prefers-reduced-motion','animateGallery'])assert.ok(motion.includes(marker),'Missing motion integration: '+marker);
assert.ok(readFileSync(path.join(root,'src/styles.css'),'utf8').includes('@view-transition'));
assert.ok(readFileSync(path.join(root,'scripts/prerender.mjs'),'utf8').includes('cssLinks+motionScripts'));
console.log('OK gallery navigation, project IDs, image metadata and motion integration');
process.exitCode=pass?0:1;

const fancy=readFileSync(path.join(root,'src/fancybox.js'),'utf8');
assert.ok(fancy.includes('Fancybox.bind')&&fancy.includes('fancybox.css'));
assert.ok(!app.includes('<dialog'));
assert.ok(readFileSync(path.join(root,'scripts/prerender.mjs'),'utf8').includes('data-fancybox'));

const reveal=readFileSync(path.join(root,'src/reveal.js'),'utf8');
for(const marker of ['motion/mini','IntersectionObserver','MutationObserver','orderRevealItems','revealDelay'])assert.ok(reveal.includes(marker));
assert.deepEqual(orderRevealItems([{top:205,index:3},{top:105,index:2},{top:101,index:1},{top:20,index:0}]).map(x=>x.index),[0,1,2,3]);
assert.equal(revealDelay(0),0);assert.equal(revealDelay(2),.17);assert.equal(revealDelay(20),.34);
for(const name of ['SpotlightCard','Magnet','GradientText','SideRays'])assert.ok(!app.includes('<'+name),'Unnecessary decorative effect: '+name);
assert.ok(!motion.includes('new Lenis')&&!motion.includes("from 'lenis'"));
assert.ok(!reveal.includes('.web-card,')&&!reveal.includes('.visual-service-tile,'));
assert.ok(app.includes('studio-label')&&app.includes('pointerdown'));

console.log('OK visual order, capped stagger and limited entrance motion');

assert.equal(websites.filter(p=>p.image).length,3);
assert.equal(software.filter(p=>p.image).length,5);
assert.equal(renders.length,5);
assert.equal(projects.flatMap(getProjectImages).length+renders.length,16);

assert.ok(app.includes('data-carousel-track')&&app.includes('servicesUrl'));
const carouselSource=readFileSync(path.join(root,'src/carousel.js'),'utf8');
for(const marker of ['EmblaCarousel','scrollNext','scrollPrev','scrollSnapList','reInit'])assert.ok(carouselSource.includes(marker));
assert.ok(!carouselSource.includes('scrollBy'));
assert.ok(readFileSync(path.join(root,'src/styles.css'),'utf8').includes('[data-embla]'));

assert.equal(services.length,6);
for(const lang of ['fa','en']){
 const page=renderServicesPage({lang,base:'/',origin:'https://vexorastudio.ir',cssLinks:'',motionScripts:'',projects,esc:String});
 for(const s of services){assert.ok(s.title[lang]&&s.lead[lang]&&s.value[lang]&&s.items[lang].length>=4);assert.ok(page.includes('id="'+s.id+'"'));}
 assert.ok(page.includes(visualCopy[lang].headline));assert.ok(page.includes('application/ld+json'));assert.ok(page.includes('projects/rafel/'));
}
assert.equal(websites.find(p=>p.id==='rafel').highlights.length,6);
for(const id of ['hakvan','impiana'])assert.equal(websites.find(p=>p.id===id).highlights.length,4);
console.log('OK bilingual service content, related links and expanded project highlights');

assert.equal(Object.keys(serviceVisuals).length,6);
for(const v of Object.values(serviceVisuals))if(v.image)assert.ok(existsSync(path.join(root,'public/assets/portfolio',v.image)));
for(const lang of ['fa','en']){const html=renderServicesPage({lang,base:'/',origin:'https://vexorastudio.ir',cssLinks:'',motionScripts:'',projects,esc:String});assert.equal((html.match(/class="service-expand"/g)||[]).length,6);assert.ok(html.includes('service-hero-mosaic')&&html.includes('id="why"'));}
assert.ok(app.includes('visual-service-grid')&&app.includes('why-mosaic'));

for(const s of services){assert.ok(existsSync(path.join(root,'public/assets/services',s.id+'.svg')));assert.ok(iconMarkup(s.id).includes('<svg'));}
assert.equal(reasonIcons.length,4);assert.equal(processIcons.length,4);
assert.ok(app.includes('assets/services/')&&app.includes('BrandIcon'));
const brandCss=readFileSync(path.join(root,'src/styles.css'),'utf8');for(const token of ['--primary:#14213d','--accent:#aa6209','--paper:#ffffff'])assert.ok(brandCss.includes(token));
for(const lang of ['fa','en']){const html=renderServicesPage({lang,base:'/',origin:'https://vexorastudio.ir',cssLinks:'',motionScripts:'',projects,esc:String});for(const s of services)assert.ok(html.includes('assets/services/'+s.id+'.svg'));assert.ok(html.includes('process-marker')&&html.includes('brand-icon'));}
console.log('OK brand color tokens, six SVG illustrations and bilingual icons');

const responsiveCss=readFileSync(path.join(root,'src/styles.css'),'utf8');
assert.ok(responsiveCss.includes('Vazirmatn Variable')&&!responsiveCss.includes('/fonts/Yekan.woff2'));
assert.equal(JSON.parse(readFileSync(path.join(root,'package.json'),'utf8')).dependencies['@fontsource-variable/vazirmatn'],'5.2.8');
assert.ok(app.includes('header-cta')&&responsiveCss.includes('@media(max-width:1000px)'));
console.log('OK bundled Persian font and responsive navigation');

for(const p of websites.filter(p=>p.image&&p.url)){for(const lang of ['fa','en']){assert.ok(p.card?.summary[lang]);assert.equal(p.card.tags[lang].length,4);}}
assert.ok(app.includes('website-card')&&app.includes('website-detail-button')&&app.includes('website-live-button')&&app.includes('webProjectGrid'));
console.log('OK dedicated website cards, bilingual summaries and service tags');

assert.equal(JSON.parse(readFileSync(path.join(root,'package.json'),'utf8')).dependencies['embla-carousel'],'8.6.0');
assert.ok(app.includes('softwareProjectGrid')&&app.includes('software-card')&&app.includes('data-carousel-viewport')&&app.includes('data-carousel-dots'));
for(const p of software.filter(p=>p.image))for(const lang of ['fa','en'])assert.equal(p.card.tags[lang].length,4);
console.log('OK Embla engine and software portfolio cards');

assert.ok(!app.includes('website-browser-bar')&&!app.includes('changeFilter'));
assert.ok(app.indexOf('id="why"')<app.indexOf('id="websites"'));
assert.ok(app.includes('vexorastudio.ir/')&&app.includes('expanded-contact'));
const staticShell=readFileSync(path.join(root,'scripts/site-shell.mjs'),'utf8');
assert.ok(staticShell.includes('BreadcrumbList')&&staticShell.includes('static-mobile-menu'));
for(const name of ['portal','layout','analytics','workflow'])assert.ok(existsSync(path.join(root,'public/assets/services',name+'.svg')));
console.log('OK simplified cards, full-width Why, contact and static page navigation');

const projectCards=app.slice(app.indexOf(' function webProjectGrid'),app.indexOf(' return <div id="home">'));
assert.equal((projectCards.match(/className="website-image" href=\{projectUrl\(item\)\}/g)||[]).length,2);
for(const marker of ['data-fancybox','SpotlightCard','website-preview-control','website-image-count','images.slice'])assert.ok(!projectCards.includes(marker),'Unexpected project-card interaction: '+marker);
assert.ok(app.includes('data-fancybox="renders"'));
console.log('OK direct project cover navigation; dedicated galleries retained');

for(const lang of ['fa','en']){assert.equal(serviceCopy[lang].reasons.length,4);assert.equal(serviceCopy[lang].steps.length,4);assert.ok(visualCopy[lang].headline&&visualCopy[lang].sub);}
assert.ok(app.includes('وکسورا در زمینه طراحی وب‌سایت')&&!app.includes('طراحی و فناوری برای رشد برند شما'));
assert.equal(visualCopy.fa.headline,'خدمات وکسورا');
console.log('OK practical bilingual service and homepage copy');

assert.ok(app.includes('<SiteFooter lang={lang}/>'));
assert.ok(staticShell.includes('export function siteFooter'));
for(const lang of ['fa','en']){const html=renderServicesPage({lang,base:'/',origin:'https://vexorastudio.ir',cssLinks:'',motionScripts:'',projects,esc:String});assert.ok(html.includes('class="site-footer"')&&html.includes('instagram.com/vexorastudio.ir/'));}
assert.ok(brandCss.includes('--primary:#14213d')&&!brandCss.includes('#0f766e'));
console.log('OK warm palette and shared bilingual footer');

assert.ok(brandCss.includes('--primary:#14213d')&&brandCss.includes('--accent:#aa6209')&&brandCss.includes('--paper:#ffffff'));

for(const name of ['web','seo','software','visual','3d','ceramic','portal','layout','analytics','workflow']){const svg=readFileSync(path.join(root,'public/assets/services',name+'.svg'),'utf8');for(const color of svg.match(/#[0-9a-f]{6}\b/gi)||[])assert.ok(['#14213d','#e5e5e5','#ffffff','#b9c3d5','#eef1f6','#aa6209','#ead8bd'].includes(color.toLowerCase()),'Unexpected illustration color '+color);}
assert.ok(!brandCss.includes('#fca311'));
console.log('OK balanced navy and amber illustrations');

for(const name of ['web','seo','software','visual','3d','ceramic','portal','layout','analytics','workflow']){const svg=readFileSync(path.join(root,'public/assets/services',name+'.svg'),'utf8');for(const color of ['#14213d','#aa6209','#eef1f6'])assert.ok(svg.includes(color),name+' missing '+color);}

assert.ok(brandCss.includes('--footer-bg:#1b1b1b')&&brandCss.includes('footer-contact-value'));
for(const lang of ['fa','en']){const html=renderServicesPage({lang,base:'/',origin:'https://vexorastudio.ir',cssLinks:'',motionScripts:'',projects,esc:String});assert.equal((html.match(/class="footer-contact-value"/g)||[]).length,4);assert.equal((html.match(/class="footer-contact-icon"/g)||[]).length,4);assert.ok(html.includes('dir="ltr">emad.gh.09@gmail.com'));}
console.log('OK neutral footer and isolated contact values');

for(const marker of ['--ease-ui:', '--time-press:120ms', '.button:active', 'object-fit:contain;transform:none!important', '#websites .website-card:first-child','@media(prefers-reduced-motion:reduce)'])assert.ok(brandCss.includes(marker),'Missing studio design rule: '+marker);
assert.ok(JSON.parse(readFileSync(path.join(root,'package.json'),'utf8')).scripts['skills:install'].includes('emilkowalski/skills'));
console.log('OK studio editorial layout, native scrolling, direct imagery and interaction tokens');
