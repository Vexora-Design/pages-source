import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const config={intro:.62,reveal:.48,distance:18,stagger:.07};
let active=false;
let galleryTween;
export function animateGallery(container,commit){
 if(!container||reduced()){commit();return;}
 galleryTween?.kill();
 galleryTween=gsap.to(container,{opacity:0,y:5,duration:.14,ease:'power1.in',onComplete:()=>{
  commit();
  requestAnimationFrame(()=>{galleryTween=gsap.fromTo(container,{opacity:0,y:6},{opacity:1,y:0,duration:.28,ease:'power2.out',clearProps:'opacity,transform'});ScrollTrigger.refresh();});
 }});
}
export function initMotion(){
 if(active)return ()=>{};
 active=true;
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const intro=gsap.utils.toArray('.hero-copy > *, .hero-image, .case-intro > *');
  // Do not hide initial content on anchor navigation or browser history restoration.
  const navigation=performance.getEntriesByType('navigation')[0];
  const direct=!location.hash&&navigation?.type!=='back_forward';
  let introTimeline;
  if(direct&&intro.length)introTimeline=gsap.fromTo(intro,{y:config.distance},{y:0,duration:config.intro,stagger:config.stagger,ease:'power3.out',clearProps:'transform'});
  const triggers=[];
  const targets=gsap.utils.toArray('.section-heading, .web-card, .render-card, .service-list article, .contact-inner > *, .case-media figure, .case-detail');
  for(const el of targets){
   // Do not hide prerendered content; move only elements still below the viewport.
   if(el.getBoundingClientRect().top<=window.innerHeight)continue;
   const anim=gsap.fromTo(el,{y:config.distance,opacity:.65},{y:0,opacity:1,duration:config.reveal,ease:'power2.out',clearProps:'opacity,transform',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
   triggers.push(anim);
  }
  let lenis,tick,observer;
  const desktop=window.matchMedia('(hover: hover) and (pointer: fine)');
  function syncScroll(){
   if(lenis){lenis.destroy();gsap.ticker.remove(tick);lenis=null;}
   if(!desktop.matches||document.documentElement.scrollHeight<=window.innerHeight+4)return;
   lenis=new Lenis({lerp:.12,smoothWheel:true,syncTouch:false,anchors:false,prevent:node=>node instanceof Element&&Boolean(node.closest('[data-lenis-prevent],dialog,.fancybox__container')),stopInertiaOnNavigate:true});
   lenis.on('scroll',ScrollTrigger.update);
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
  const refresh=()=>ScrollTrigger.refresh();
  window.addEventListener('load',refresh);document.fonts?.ready.then(()=>{if(active)refresh()});
  return ()=>{introTimeline?.kill();for(const tween of triggers){tween.scrollTrigger?.kill();tween.kill();}gsap.set([...intro,...targets],{clearProps:'opacity,transform'});desktop.removeEventListener('change',syncScroll);document.removeEventListener('click',onClick);window.removeEventListener('load',refresh);if(lenis){lenis.destroy();gsap.ticker.remove(tick);}observer?.disconnect();};
 });
 return ()=>{active=false;galleryTween?.kill();mm.revert();};
}
