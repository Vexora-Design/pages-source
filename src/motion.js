import gsap from 'gsap';
import { initReveal } from './reveal.js';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';


const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let active=false;
let galleryTween;
export function animateGallery(container,commit){
 if(!container||reduced()){commit();return;}
 galleryTween?.kill();
 galleryTween=gsap.to(container,{opacity:0,y:5,duration:.14,ease:'power1.in',onComplete:()=>{
  commit();
  requestAnimationFrame(()=>{galleryTween=gsap.fromTo(container,{opacity:0,y:6},{opacity:1,y:0,duration:.28,ease:'power2.out',clearProps:'opacity,transform'});});
 }});
}
export function initMotion(){
 if(active)return ()=>{};
 active=true;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const stopReveal=initReveal();
  let lenis,tick;
  const desktop=window.matchMedia('(hover: hover) and (pointer: fine)');
  function syncScroll(){
   if(lenis){lenis.destroy();gsap.ticker.remove(tick);lenis=null;}
   if(!desktop.matches||document.documentElement.scrollHeight<=window.innerHeight+4)return;
   lenis=new Lenis({lerp:.12,smoothWheel:true,syncTouch:false,anchors:false,prevent:node=>node instanceof Element&&Boolean(node.closest('[data-lenis-prevent],dialog,.fancybox__container')),stopInertiaOnNavigate:true});
   
   tick=time=>lenis?.raf(time*1000);
   gsap.ticker.add(tick);
  }
  syncScroll();desktop.addEventListener('change',syncScroll);
  // Preserve native anchor/hash/history behavior and skip-link accessibility.
  function onClick(e){
   if(!lenis||document.querySelector('.fancybox__container')||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   const link=e.target instanceof Element?e.target.closest('a[href^="#"]'):null;
   if(!link||link.classList.contains('skip')||link.target||link.hasAttribute('download'))return;
   const hash=link.getAttribute('href');if(!hash||hash==='#')return;
   let id;try{id=decodeURIComponent(hash.slice(1));}catch{return;}
   const target=document.getElementById(id);if(!target)return;
   e.preventDefault();
   const offset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
   if(location.hash!==hash)history.pushState(null,'',hash);
   lenis.scrollTo(target,{offset:-offset,duration:.85,onComplete:()=>{if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}});
  }
  document.addEventListener('click',onClick);
  return ()=>{stopReveal();desktop.removeEventListener('change',syncScroll);document.removeEventListener('click',onClick);if(lenis){lenis.destroy();gsap.ticker.remove(tick);}};
 });
 return ()=>{active=false;galleryTween?.kill();mm.revert();};
}
