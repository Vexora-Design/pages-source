// Native scroll-snap carousel shared by React and static case-study pages.
// No autoplay; keyboard, touch and RTL use the browser's own scrolling.
let active=false;
export function initCarousels(){
 if(active)return;active=true;
 const sel='[data-carousel]';
 const trackOf=root=>root.querySelector('[data-carousel-track]');
 const slidesOf=track=>[...track.children].filter(x=>x.matches('[data-slide]'));
 function update(root){
  const track=trackOf(root);if(!track)return;
  const items=slidesOf(track), prev=root.querySelector('[data-carousel-prev]'),next=root.querySelector('[data-carousel-next]'),count=root.querySelector('[data-carousel-count]');
  const rtl=getComputedStyle(track).direction==='rtl',box=track.getBoundingClientRect();
  const first=items[0]?.getBoundingClientRect(),last=items.at(-1)?.getBoundingClientRect();
  const atStart=!first||(rtl?first.right<=box.right+3:first.left>=box.left-3);
  const atEnd=!last||(rtl?last.left>=box.left-3:last.right<=box.right+3);
  if(prev)prev.disabled=atStart;if(next)next.disabled=atEnd;
  const visible=items.map((item,i)=>({i,b:item.getBoundingClientRect()})).filter(({b})=>Math.min(b.right,box.right)-Math.max(b.left,box.left)>Math.min(b.width,box.width)*.5);
  const label=items.length?(visible.length?(visible[0].i+1)+(visible.length>1?'–'+(visible.at(-1).i+1):''):'1')+' / '+items.length:'0 / 0';if(count&&count.textContent!==label)count.textContent=label;
  root.dataset.carouselReady='';
 }
 function go(root,step){
  const track=trackOf(root);if(!track)return;
  const slides=slidesOf(track);if(!slides.length)return;
  const gap=parseFloat(getComputedStyle(track).columnGap)||0;
  const width=slides[0].getBoundingClientRect().width+gap;
  const dir=getComputedStyle(track).direction==='rtl'?-1:1;
  track.scrollBy({left:step*width*dir,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 function scan(){document.querySelectorAll(sel).forEach(update);}
 document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-carousel-prev],[data-carousel-next]');if(btn){const root=btn.closest(sel);if(root)go(root,btn.hasAttribute('data-carousel-next')?1:-1);}});
 document.addEventListener('scroll',e=>{if(e.target instanceof Element&&e.target.matches('[data-carousel-track]'))update(e.target.closest(sel));},true);
 document.addEventListener('keydown',e=>{const track=e.target;if(!(track instanceof Element)||!track.matches('[data-carousel-track]'))return;if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const rtl=getComputedStyle(track).direction==='rtl';go(track.closest(sel),(e.key==='ArrowRight'?1:-1)*(rtl?-1:1));});
 const observer=new MutationObserver(()=>scan());observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['dir']});
 // Avoid observing counter text mutations in a loop: update only changed counter values.
 window.addEventListener('resize',scan,{passive:true});window.addEventListener('load',scan);scan();
}
