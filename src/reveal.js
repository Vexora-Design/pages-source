import { animate } from 'motion/mini';
import { orderRevealItems, revealDelay } from './reveal-order.js';

const selector='.hero-copy > *, .hero-image, .section-heading > *, .web-card, .filters, .render-carousel, .service-list > article, .visual-service-tile, .visual-why-copy > h2, .visual-why-copy > p, .why-tags, .why-accordion, .why-mosaic, .services-hero-copy > *, .service-feature > *, .contact-inner > div > *, .contact-inner address > a, .case-intro > *, .project-hero-image, .case-contact > *, .contact-panel > *, .case-carousel, .case-empty, .case-detail > h2, .case-highlight, .services-hero:not(.visual-services-hero) > *, .service-hero-mosaic, .services-jump, .service-detail > *, .why-home > h2, .why-grid > article, .service-process > h2, .process-grid > article, .services-final > *, .service-cta, .case-links, .footer > *';
const ease=[.22,1,.36,1];
const config={distance:30,duration:.64,stagger:.085,maxDelay:.34};

export function initReveal(){
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{};
 const records=new Map(),queue=new Set();
 const compact=matchMedia('(max-width: 760px)').matches;
 const distance=compact?18:config.distance;
 let raf=0,disposed=false;
 const nav=performance.getEntriesByType('navigation')[0];
 const restored=Boolean(location.hash)||nav?.type==='back_forward';
 function finish(el){
  const state=records.get(el);
  if(!state)return;
  state.done=true;queue.delete(el);observer.unobserve(el);
  state.animation?.stop();
  el.style.removeProperty('clip-path');
  el.removeAttribute('data-reveal-state');
  el.style.removeProperty('opacity');
  el.style.removeProperty('transform');
 }
 function flush(){
  raf=0;if(disposed)return;
  const items=orderRevealItems([...queue].filter(el=>el.isConnected).map(el=>({el,top:el.getBoundingClientRect().top,index:records.get(el).index})));
  queue.clear();
  let started=0;
  for(const {el} of items){
   const state=records.get(el);
   if(!state||state.done)continue;
   if(el.getBoundingClientRect().bottom<0){finish(el);continue;}
   observer.unobserve(el);state.done=true;
   // Animate explicit opacity and translateY keyframes; the prerendered HTML remains visible without JS.
   el.style.opacity='0';el.style.transform='translateY('+distance+'px)';
   el.setAttribute('data-reveal-state','running');
   const delay=revealDelay(started++,compact ? .045:config.stagger,compact ? .14:config.maxDelay);
   try{
    const heroImage=el.classList.contains('hero-image');
    const frames={opacity:[0,1],transform:['translateY('+distance+'px)','translateY(0px)'],...(heroImage?{clipPath:['inset(12% 0 0 0)','inset(0% 0 0 0)']}:{})};
    state.animation=animate(el,frames,{duration:compact ? .36 : heroImage ? .85 : config.duration,delay,ease});
    Promise.resolve(state.animation).then(()=>{if(!disposed){el.style.removeProperty('clip-path');el.removeAttribute('data-reveal-state');el.style.removeProperty('opacity');el.style.removeProperty('transform');}}).catch(()=>finish(el));
   }catch{finish(el);}
  }
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting)queue.add(entry.target);
   else if(entry.boundingClientRect.bottom<0)finish(entry.target);
  }
  if(queue.size&&!raf)raf=requestAnimationFrame(flush);
 },{rootMargin:'0px 0px -7% 0px',threshold:0});
 function scan(initial=false){
  if(disposed)return;
  for(const [el,state] of records)if(!el.isConnected){state.animation?.stop();observer.unobserve(el);queue.delete(el);records.delete(el);}
  const elements=[...document.querySelectorAll(selector)];
  elements.forEach((el,index)=>{
   if(records.has(el))return;
   const rect=el.getBoundingClientRect();
   if(rect.width===0||rect.height===0)return;
   records.set(el,{index,done:false});
   if(rect.bottom<=0||(initial&&restored&&rect.top<innerHeight)){finish(el);return;}
   el.setAttribute('data-reveal-state','pending');
   observer.observe(el);
   if(rect.top<innerHeight*.93&&rect.bottom>0){queue.add(el);if(!raf)raf=requestAnimationFrame(flush);}
  });
 }
 // Keyboard navigation and rapid scroll must never strand invisible content.
 function onFocus(e){const el=e.target instanceof Element?e.target.closest('[data-reveal-state]'):null;if(el)finish(el);}
 function onScroll(){for(const [el,state] of records)if(!state.done&&el.getBoundingClientRect().bottom<=0)finish(el);}
 const mutations=new MutationObserver(()=>scan());
 mutations.observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
 document.addEventListener('focusin',onFocus);
 window.addEventListener('scroll',onScroll,{passive:true});
 scan(true);
 return ()=>{
  disposed=true;cancelAnimationFrame(raf);observer.disconnect();mutations.disconnect();
  document.removeEventListener('focusin',onFocus);window.removeEventListener('scroll',onScroll);
  for(const el of records.keys())finish(el);
  records.clear();queue.clear();
 };
}
