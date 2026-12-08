import {actualWebsites,actualSoftware,actualRenders} from './portfolio-actual.js';
// Set image to a path relative to public/ once a real screenshot is supplied.
// No unverified external URLs, client claims or fabricated website screenshots.
// Optional images: [{image:'assets/websites/example-mobile.webp',alt:{fa:'...',en:'...'}}].
// Optional render thumbnail: smaller preview; image always points at the full original.
export const websites = [...actualWebsites,
 {id:'bismark',name:'Bismark Drinks',color:'#d8e1df',image:null,url:null,description:{fa:'طرح معرفی برند نوشیدنی',en:'Beverage brand showcase concept'},alt:{fa:'نمای وب‌سایت نوشیدنی بیسمارک',en:'Bismark Drinks website screenshot'}},
 {id:'nutora',name:'Nutora',color:'#e4dfd4',image:null,url:null,description:{fa:'طرح معرفی محصولات آجیل',en:'Nut and snack product showcase concept'},alt:{fa:'نمای وب‌سایت نوتورا',en:'Nutora website screenshot'}},
 {id:'nivora',name:'Nivora',color:'#dcdfe7',image:null,url:null,description:{fa:'طرح رابط و تجربه کاربری وب',en:'Web interface and user experience concept'},alt:{fa:'نمای وب‌سایت نیوورا',en:'Nivora website screenshot'}},
 {id:'pamor',name:'Pamor',color:'#e1dce4',image:null,url:null,description:{fa:'طرح معرفی برند مراقبت از پا',en:'Foot-care brand showcase concept'},alt:{fa:'نمای وب‌سایت پامور',en:'Pamor website screenshot'}}
];
export const renders = actualRenders;

export const software = [...actualSoftware,
 {id:'icc-profile-studio',name:'ICC Profile Studio',color:'#dce2e5',image:null,url:null,description:{fa:'ابزار بررسی، مقایسه و ویرایش پروفایل‌های رنگ ICC',en:'ICC color profile inspection, comparison and editing tool'},alt:{fa:'رابط نرم‌افزار ICC Profile Studio',en:'ICC Profile Studio interface'},details:{fa:['بررسی مشخصات و کانال‌های رنگ پروفایل','نمایش و مقایسه گستره رنگ در دو و سه بعد'],en:['Profile metadata and color channel inspection','2D and 3D gamut visualization and comparison']}},
 {id:'3d-viewer',name:'3D Viewer',color:'#e2e0e8',image:null,url:null,description:{fa:'نمایشگر سه‌بعدی برای بررسی مدل‌ها و متریال',en:'3D viewer for inspecting models and materials'},alt:{fa:'رابط نمایشگر سه‌بعدی',en:'3D viewer interface'},details:{fa:['بررسی مدل، مقیاس و جهت قرارگیری','تنظیم نمایش و نور برای مشاهده مدل'],en:['Model, scale and orientation inspection','Display and lighting controls for model viewing']}}
];
export const projects = [...websites.map(p=>({...p,kind:'web'})),...software.map(p=>({...p,kind:'software'}))];
// Only index a project after its content and imagery have been reviewed by the owner.
export const isIndexableProject = p => p.reviewed === true && Boolean(p.image);
