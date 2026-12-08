// Set image to a path relative to public/ once a real screenshot is supplied.
// No unverified external URLs, client claims or fabricated website screenshots.
// Optional images: [{image:'assets/websites/example-mobile.webp',alt:{fa:'...',en:'...'}}].
// Optional render thumbnail: smaller preview; image always points at the full original.
export const websites = [
 {id:'bismark',name:'Bismark Drinks',color:'#d8e1df',image:null,url:null,description:{fa:'طرح معرفی برند نوشیدنی',en:'Beverage brand showcase concept'},alt:{fa:'نمای وب‌سایت نوشیدنی بیسمارک',en:'Bismark Drinks website screenshot'}},
 {id:'nutora',name:'Nutora',color:'#e4dfd4',image:null,url:null,description:{fa:'طرح معرفی محصولات آجیل',en:'Nut and snack product showcase concept'},alt:{fa:'نمای وب‌سایت نوتورا',en:'Nutora website screenshot'}},
 {id:'nivora',name:'Nivora',color:'#dcdfe7',image:null,url:null,description:{fa:'طرح رابط و تجربه کاربری وب',en:'Web interface and user experience concept'},alt:{fa:'نمای وب‌سایت نیوورا',en:'Nivora website screenshot'}},
 {id:'pamor',name:'Pamor',color:'#e1dce4',image:null,url:null,description:{fa:'طرح معرفی برند مراقبت از پا',en:'Foot-care brand showcase concept'},alt:{fa:'نمای وب‌سایت پامور',en:'Pamor website screenshot'}}
];
export const renders = [
 {id:'arch',category:'architecture',image:'assets/architectural-viz.webp',concept:true,title:{fa:'تجسم معماری',en:'Architectural visualization'},alt:{fa:'تصویر مفهومی تجسم معماری',en:'Conceptual architectural visualization'}},
 {id:'material',category:'product',image:'assets/ceramic-detail.webp',concept:true,title:{fa:'جزئیات متریال',en:'Material detail'},alt:{fa:'تصویر مفهومی سطح و متریال سرامیکی',en:'Conceptual ceramic material detail'}},
 {id:'collection',category:'ceramic',image:'assets/ceramic-collection.webp',concept:true,title:{fa:'کالکشن پرسلان',en:'Porcelain collection'},alt:{fa:'تصویر مفهومی مجموعه پرسلان',en:'Conceptual porcelain collection'}}
];

export const software = [
 {id:'icc-profile-studio',name:'ICC Profile Studio',color:'#dce2e5',image:null,url:null,description:{fa:'ابزار بررسی، مقایسه و ویرایش پروفایل‌های رنگ ICC',en:'ICC color profile inspection, comparison and editing tool'},alt:{fa:'رابط نرم‌افزار ICC Profile Studio',en:'ICC Profile Studio interface'},details:{fa:['بررسی مشخصات و کانال‌های رنگ پروفایل','نمایش و مقایسه گستره رنگ در دو و سه بعد'],en:['Profile metadata and color channel inspection','2D and 3D gamut visualization and comparison']}},
 {id:'accounting-tools',name:'Accounting Tools',color:'#e4e6df',image:null,url:null,description:{fa:'ابزار تحت وب مدیریت مشتریان، فاکتورها و موجودی',en:'Web-based customer, invoice and inventory management tool'},alt:{fa:'نمای ابزار حسابداری',en:'Accounting tool interface'},details:{fa:['مدیریت اطلاعات مشتری و اسناد مالی','پیگیری موجودی و گردش کار فروش'],en:['Customer and financial document management','Inventory and sales workflows']}},
 {id:'3d-viewer',name:'3D Viewer',color:'#e2e0e8',image:null,url:null,description:{fa:'نمایشگر سه‌بعدی برای بررسی مدل‌ها و متریال',en:'3D viewer for inspecting models and materials'},alt:{fa:'رابط نمایشگر سه‌بعدی',en:'3D viewer interface'},details:{fa:['بررسی مدل، مقیاس و جهت قرارگیری','تنظیم نمایش و نور برای مشاهده مدل'],en:['Model, scale and orientation inspection','Display and lighting controls for model viewing']}}
];
export const projects = [...websites.map(p=>({...p,kind:'web'})),...software.map(p=>({...p,kind:'software'}))];
// Only index a project after its content and imagery have been reviewed by the owner.
export const isIndexableProject = p => p.reviewed === true && Boolean(p.image);
