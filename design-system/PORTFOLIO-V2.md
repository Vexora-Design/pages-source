# VEXORA portfolio v2 — design direction
Reference: Anthropic frontend-design, vendored without modification at .agents/skills/frontend-design/SKILL.md.
## Plan and critique
The old site placed visual effects ahead of actual work. The revised concept is a clean studio portfolio, not a generic agency landing page. Use a split hero with one material image beside a literal headline, then lead directly into a two-column website gallery. Keep images and captions separate so neither copy nor overlays obscure the work. The 3D gallery uses a different background to establish a clear independent section.
Rejected: full-screen WebGL hero, marquee, numbered decorative labels, gradients, scroll-triggered reveal on every section, and identical rounded SaaS cards.
## Tokens
- Paper #f5f5f3; white #ffffff; ink #202322; muted #575c59; divider #d5d8d5; dark contact #262b28.
- Persian: Yekan when licensed font exists, then Vazirmatn. English: Manrope, DM Sans.
- Layout: max 1440px, responsive gutters, 2-column image galleries, mobile single column. Text follows language direction. Images retain full color.
- Interaction: only necessary navigation, category filters, language control, native dialog for full images. Respect reduced motion and keyboard focus.
## Content
Four proposed website projects are Bismark Drinks, Nutora, Nivora and Pamor. They are candidate entries rather than confirmed client engagements. Until the owner provides screenshots, render labeled placeholders. Never invent screenshots or project outcomes. Update src/portfolio.js when the owner sends assets. Existing concept imagery stays visibly labeled until replaced with confirmed original work.
## Layout
Header: wordmark | project sections | language
Hero: direct headline and actions | material photograph
Web: two-by-two large screenshot grid
3D: category filters | image grid | native full-size viewer
Services: three concise columns
Contact: direct communication links; no form

## Refinement
Use a visible expand affordance, native modal with previous/next buttons and direction-aware arrow keys, focus restoration, original-image link, scroll lock, and mobile-sized controls. Website covers retain their full frame; additional desktop and mobile screenshots are supported. Render thumbnails may be independent of full-resolution files. Avoid animation and overlay text on actual image content.

## Portfolio v3
Split commercial web concepts from software and custom tools. Project pages use a real HTML document with a direct title, concise description, full uncropped images, actual project facts, and a return path. Use noindex until reviewed original imagery is present. The homepage is prerendered at build time for crawlers and hydrated for interaction. Keep project pages usable without JavaScript. No invented outcomes, clients, screenshots or performance metrics. Gallery entries may declare a CSS aspect ratio (e.g. 4 / 5 or 16 / 9); thumbnails retain original composition.

## Motion system
GSAP + ScrollTrigger: one intro sequence and restrained once-only viewport reveals. Lenis: optional desktop wheel smoothing; native touch, anchors, keyboard, and history remain intact. Native same-origin cross-document View Transitions: 180ms exit, 360ms entry with normal navigation fallback. Gallery filter: short exit and entry. No loading mask or required JS for content. Respect reduced motion, avoid smooth scrolling in dialogs, and do not animate every hover. Shared motion module src/motion.js is lazily loaded on home and static case studies.

## Fancybox (staging)
The official @fancyapps/ui v6 package replaces the native lightbox. Gallery groups are scoped to each project or the currently rendered filtered collection. Original image links work without JavaScript. The same delegated integration loads on static case study pages. Lenis ignores Fancybox overlays. Fancybox v6 is commercial software: https://fancyapps.com/pricing/. Development/staging evaluation is permitted; obtain the applicable license before merging and publishing to production. No license purchase or approval is assumed.

## React Bits and ordered reveals
The previous weak ScrollTrigger reveal is replaced by the Motion package's DOM animation API (motion/mini) so the same engine runs on hydrated React and independent static project pages. One IntersectionObserver collects visible elements; batches are sorted top-to-bottom, then DOM/reading order within each row, with 85ms stagger capped at 340ms. Elements reveal from opacity 0 and translateY(30px) over 640ms, once. Dynamic filter results are discovered automatically. Reduced motion, keyboard focus, history/anchor restoration, and skipped elements are handled without making SSR content dependent on JS. GSAP remains for filter transitions and Lenis ticker, CSS View Transitions for navigation. React Bits sources retained unchanged: Magnet on hero CTA, SpotlightCard on service cards, GradientText on contact heading, SideRays behind contact (not behind portfolio imagery). 
