import { Fancybox } from '@fancyapps/ui/dist/fancybox/';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const fa = {
 CLOSE:'بستن',NEXT:'تصویر بعدی',PREV:'تصویر قبلی',ERROR:'تصویر بارگیری نشد',
 IMAGE_ERROR:'تصویر بارگیری نشد',TOGGLE_THUMBS:'تصاویر کوچک',TOGGLE_FULLSCREEN:'تمام‌صفحه',
 TOGGLE_ZOOM:'بزرگ‌نمایی',ZOOM_IN:'بزرگ‌نمایی',ZOOM_OUT:'کوچک‌نمایی',
 DOWNLOAD:'دریافت تصویر',ITERATEZOOM:'تغییر بزرگ‌نمایی',RESET:'بازنشانی'
};
const selector='a[data-fancybox]';
let initialized=false;
export function initFancybox(){
 if(initialized)return;
 initialized=true;
 function bind(){
  Fancybox.unbind(selector);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl=document.documentElement.lang==='fa';
  Fancybox.bind(selector,{
   ...(rtl?{l10n:fa}:{}),
   zoomEffect:!reduced,
   ...(reduced?{showClass:false,hideClass:false}:{}),
   Carousel:{Toolbar:{display:{left:['counter'],middle:['zoomIn','zoomOut','toggle1to1'],right:['download','fullscreen','thumbs','close']}}}
  });
 }
 bind();
 const observer=new MutationObserver(bind);
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
 const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
 mq.addEventListener('change',bind);
}
