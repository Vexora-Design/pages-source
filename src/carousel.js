import EmblaCarousel from 'embla-carousel';

// The same Embla engine used by shadcn/ui. DOM adapter supports both React and prerendered pages.
let active=false;
export function initCarousels(){
 if(active)return;active=true;
 const instances=new Map();
 const selector='[data-carousel]';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const direction=root=>getComputedStyle(root).direction==='rtl'?'rtl':'ltr';
 function setup(root){
  const viewport=root.querySelector('[data-carousel-viewport]');
  const track=root.querySelector('[data-carousel-track]');
  if(!viewport||!track||!track.querySelector('[data-slide]'))return;
  root.dataset.embla='';
  const opts=()=>({align:'start',containScroll:'trimSnaps',direction:direction(root),dragFree:false,skipSnaps:false,loop:false,slidesToScroll:1,slides:'[data-slide]',duration:reduced.matches?0:25,watchSlides:false});
  let api;
  try{api=EmblaCarousel(viewport,opts());}catch(e){delete root.dataset.embla;console.error('Carousel initialization failed',e);return;}
  const entry={api,track,dir:direction(root),slides:[...track.querySelectorAll(':scope > [data-slide]')]};
  instances.set(root,entry);
  const dots=root.querySelector('[data-carousel-dots]');
  const prev=root.querySelector('[data-carousel-prev]'),next=root.querySelector('[data-carousel-next]'),count=root.querySelector('[data-carousel-count]');
  function sync(){
   const snaps=api.scrollSnapList(),selected=api.selectedScrollSnap(),total=snaps.length;
   if(prev)prev.disabled=!api.canScrollPrev();if(next)next.disabled=!api.canScrollNext();
   if(count){const label=total?(selected+1)+' / '+total:'0 / 0';if(count.textContent!==label)count.textContent=label;}
   if(dots){
    if(dots.children.length!==total){dots.replaceChildren(...snaps.map((_,i)=>{const b=document.createElement('button');b.type='button';b.dataset.carouselDot=String(i);b.className='carousel-dot';return b;}));}
    [...dots.children].forEach((b,i)=>{const label=(entry.dir==='rtl'?'اسلاید ':'Slide ')+(i+1);b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(i===selected));});
    dots.hidden=total<2;
   }
   root.dataset.carouselReady='';
  }
  entry.sync=sync;
  entry.refresh=(reset)=>{entry.dir=direction(root);entry.slides=[...track.querySelectorAll(':scope > [data-slide]')];api.reInit({...opts(),...(reset?{startIndex:0}:{})});sync();};
  api.on('select',sync).on('reInit',sync);sync();
 }
 function scan(){
  for(const [root,entry] of instances){if(!root.isConnected||!root.querySelector('[data-slide]')){entry.api.destroy();delete root.dataset.embla;delete root.dataset.carouselReady;instances.delete(root);}}
  document.querySelectorAll(selector).forEach(root=>{
   const e=instances.get(root);if(!e){setup(root);return;}
   const slides=[...e.track.querySelectorAll(':scope > [data-slide]')];
   const changed=slides.length!==e.slides.length||slides.some((x,i)=>x!==e.slides[i]);
   if(changed||direction(root)!==e.dir)e.refresh(changed);
  });
 }
 let raf=0;function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;scan();});}
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-carousel-prev],[data-carousel-next],[data-carousel-dot]');
  if(!b)return;const api=instances.get(b.closest(selector))?.api;if(!api)return;
  if(b.hasAttribute('data-carousel-dot'))api.scrollTo(Number(b.dataset.carouselDot),reduced.matches);
  else if(b.hasAttribute('data-carousel-next'))api.scrollNext(reduced.matches);
  else api.scrollPrev(reduced.matches);
 });
 document.addEventListener('keydown',e=>{
  const viewport=e.target;if(!(viewport instanceof Element)||!viewport.matches('[data-carousel-viewport]')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const root=viewport.closest(selector),entry=instances.get(root);if(!entry)return;
  e.preventDefault();const api=entry.api;
  if(e.key==='Home')api.scrollTo(0,reduced.matches);
  else if(e.key==='End')api.scrollTo(api.scrollSnapList().length-1,reduced.matches);
  else if((e.key==='ArrowRight')===(entry.dir==='ltr'))api.scrollNext(reduced.matches);
  else api.scrollPrev(reduced.matches);
 });
 const observer=new MutationObserver(schedule);
 observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['dir']});
 reduced.addEventListener('change',()=>{for(const entry of instances.values())entry.refresh(false)});
 scan();
}
