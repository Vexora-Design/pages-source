import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { websites, renders } from '../src/portfolio.js';
const root=path.resolve(import.meta.dirname,'..');
const files=['src/App.jsx','src/styles.css','src/main.jsx','src/portfolio.js','public/assets/hero-ceramics.webp','scripts/build.mjs','vexora.config.json',...websites.filter(x=>x.image).map(x=>'public/'+x.image),...renders.map(x=>'public/'+x.image)];
let pass=true;
for(const file of files){const ok=existsSync(path.join(root,file));console.log((ok?'OK':'MISSING')+' '+file);pass&&=ok;}
const app=readFileSync(path.join(root,'src/App.jsx'),'utf8');
for(const marker of ['vexora_lang','id="websites"','id="renders"','id="contact"','showModal']){const ok=app.includes(marker);console.log((ok?'OK':'MISSING')+' '+marker);pass&&=ok;}
if(websites.length<4||new Set(websites.map(x=>x.id)).size!==websites.length||new Set(renders.map(x=>x.id)).size!==renders.length){console.error('Portfolio entries invalid');pass=false;}
if(!readFileSync(path.join(root,'index.html'),'utf8').includes('lang="fa"'))pass=false;
if(!readFileSync(path.join(root,'src/styles.css'),'utf8').includes('prefers-reduced-motion'))pass=false;
process.exitCode=pass?0:1;
