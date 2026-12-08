// Shared, accessible navigation for static project and service pages.
const l=(lang,fa,en)=>lang==='fa'?fa:en;
export function siteHeader({lang,base,alternate,esc,current}){
 const nav=[['websites','نمونه‌سایت‌ها','Web projects'],['software','نرم‌افزارها','Software'],['renders','رندرهای سه‌بعدی','3D gallery'],['services','خدمات','Services'],['contact','تماس','Contact']];
 const links=nav.map(([id,fa,en])=>'<a href="'+esc(id==='services'?base+(lang==='en'?'en/':'')+'services/':base+'#'+id)+'"'+(current===id?' aria-current="page"':'')+'>'+l(lang,fa,en)+'</a>').join('');
 const brand='<a class="brand" href="'+esc(base)+'" aria-label="VEXORA"><svg viewBox="0 0 42 42" aria-hidden="true"><path d="M4.5 8h10l6.4 14.6L28 8h9.5L24 35h-6.2L4.5 8Z" fill="currentColor"/></svg><span>VEXORA<span class="brand-dot">.</span></span></a>';
 return '<a class="skip" href="#main">'+l(lang,'رفتن به محتوا','Skip to content')+'</a><header class="site-header static-header"><div class="wrap header-inner">'+brand+'<nav class="nav static-nav" aria-label="'+l(lang,'منوی اصلی','Main menu')+'">'+links+'</nav><div class="header-actions"><a class="header-cta" href="'+esc(base+'#contact')+'">'+l(lang,'همکاری','Contact')+'</a><a class="language static-language" href="'+esc(alternate)+'" hreflang="'+(lang==='fa'?'en':'fa')+'">'+l(lang,'EN','فا')+'</a><details class="static-mobile-menu"><summary class="menu-toggle" aria-label="'+l(lang,'منوی اصلی','Main menu')+'"><svg viewBox="0 0 24 24" width="23" height="23" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary><nav aria-label="'+l(lang,'منوی اصلی','Main menu')+'">'+links+'</nav></details></div></div></header>';
}
export function breadcrumbs({lang,base,esc,items}){
 const crumbs=[{name:l(lang,'صفحه اصلی','Home'),href:base},...items];
 return '<nav class="wrap breadcrumbs" aria-label="'+l(lang,'مسیر صفحه','Breadcrumb')+'"><ol>'+crumbs.map((item,i)=>'<li>'+(i===crumbs.length-1?'<span aria-current="page">'+esc(item.name)+'</span>':'<a href="'+esc(item.href)+'">'+esc(item.name)+'</a>')+'</li>').join('')+'</ol></nav>';
}
export function breadcrumbSchema({origin,base,lang,items}){
 const crumbs=[{name:l(lang,'صفحه اصلی','Home'),href:base},...items];
 return JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:new URL(item.href,origin).href}))}).replace(/</g,'\\u003c');
}
export function capabilityVisual(project,index){
 const maps={rafel:['web','seo','portal','layout','ceramic','visual'],hakvan:['web','ceramic','visual','3d'],impiana:['web','ceramic','visual','3d'],'accounting-tools':['analytics','software','visual','analytics'],'ceramiq-profiler':['ceramic','software','analytics','software'],'motor-management':['software','workflow','visual','analytics'],'stock-catalog-creator':['ceramic','analytics','visual'],'cardex-analyzer':['analytics','analytics','analytics','analytics']};
 return maps[project]?.[index]||'software';
}
