import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { websites, software, projects, isIndexableProject, renders } from '../src/portfolio.js';
import { getProjectImages, moveGalleryIndex } from '../src/gallery.js';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'..');
const files=['src/App.jsx','src/styles.css','src/main.jsx','src/portfolio.js','src/gallery.js','src/entry-server.jsx','scripts/prerender.mjs','public/assets/hero-ceramics.webp','scripts/build.mjs','vexora.config.json',...projects.flatMap(getProjectImages).map(x=>'public/'+x.image),...renders.flatMap(x=>[x.image,x.thumbnail].filter(Boolean).map(y=>'public/'+y))];
let pass=true;
for(const file of files){const ok=existsSync(path.join(root,file));console.log((ok?'OK':'MISSING')+' '+file);pass&&=ok;}
const app=readFileSync(path.join(root,'src/App.jsx'),'utf8');
for(const marker of ['vexora_lang','id="websites"','id="renders"','id="contact"','showModal']){const ok=app.includes(marker);console.log((ok?'OK':'MISSING')+' '+marker);pass&&=ok;}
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
console.log('OK gallery navigation, project IDs and image metadata');
process.exitCode=pass?0:1;
