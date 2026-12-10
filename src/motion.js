import gsap from 'gsap';
import { initReveal } from './reveal.js';

// Native scrolling keeps wheel, touch, keyboard, hash and history behavior consistent.
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let active=false;
let galleryTween;
export function animateGallery(container,commit){
 galleryTween?.kill();
 if(!container||reduced()){commit();return;}
 // Commit the new state immediately; never delay or lose a requested selection.
 commit();
 galleryTween=gsap.fromTo(container,{opacity:.78,y:3},{opacity:1,y:0,duration:.18,ease:'power2.out',overwrite:true,clearProps:'opacity,transform'});
}
export function initMotion(){
 if(active)return ()=>{};
 active=true;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>initReveal());
 return ()=>{active=false;galleryTween?.kill();mm.revert();};
}
