# VEXORA — Design & Digital Development

VEXORA's independent creative portfolio, redesigned as a content-led, responsive editorial website. Built with **React 19, Vite, Lucide icons** (legacy React Bits and GSAP source retained for reference).

## Site and source

- **Source:** https://github.com/Vexora-Design/pages-source
- **Published GitHub Pages repo:** https://github.com/Vexora-Design/vexora-design.github.io
- **Site:** https://vexora-design.github.io/ (or the repository's configured CNAME domain)

No files or workflows in `emadgh/emadgh.github.io` are involved.

## Local development

```bash
npm install
npm run dev
```

### Independent build directory

By default `npm run build` writes to a sibling folder named `<source-folder>-build`.

```bash
npm run build
npm run build -- --out ../vexora-design.github.io
npm run build -- --out "D:/Sites/VEXORA-build"
```

You may alternatively set `VEXORA_BUILD_DIR` or `outputDir` in `vexora.config.json`. Built website files overwrite older built files in the output directory **except preserved metadata** (`.git`, `.github`, `CNAME`, README, etc.). Do not use a destination containing unrelated work.

## Languages and typography

Persian (`fa`, `rtl`) is the default. Language changes persist for one year in a `SameSite=Lax` cookie named `vexora_lang` and toggle `document.documentElement.dir` and `lang`. English is LTR. The CSS prioritizes Yekan; place your properly licensed `Yekan.woff2` in `public/fonts`. Until then `Vazirmatn` is used as fallback. Proprietary fonts are not bundled.

## Portfolio content and image replacement
The main branch contains the new portfolio; the previous design is preserved at `archive/design-v1`.
- Edit `src/portfolio.js` to change website and render entries.
- Put real screenshots in `public/assets/websites/` and set each website's `image` to e.g. `assets/websites/bismark.webp`. Set `url` only if verified. The four proposed entries show honest placeholders until screenshots arrive.
- Add original renders to `public/assets/renders/`, with Persian and English title and alt text. Set `concept: false` only for confirmed actual portfolio work.
- Run `npm run check` and `npm run build:local` after adding images.
## Design reference
The official Anthropic frontend-design skill is included in `.agents/skills/frontend-design/` with its license. See `design-system/PORTFOLIO-V2.md` for current decisions. Old design documents are retained as historical references only.
## Deployment
Source and production output remain separate. Push source to main; the source publishing workflow uses the optional VEXORA_DEPLOY_TOKEN. Alternatively use the build repository Actions workflow Rebuild VEXORA from official source. Preserve CNAME and do not deploy to emadgh/emadgh.github.io.

### Multiple screenshots and full-resolution renders
A website entry can provide optional `images` (array of objects containing `image` and bilingual `alt`) in addition to its cover `image`. The gallery shows the cover and subsequent screenshots with keyboard and button navigation. A render may provide `thumbnail` to avoid loading a high-resolution original in the grid; the viewer and original-file link use `image`. Run `npm run check` to verify every referenced asset and bilingual alt text.

## Portfolio v3: static project pages and SEO
Both build commands prerender the Persian homepage and generate bilingual HTML case studies at /projects/<id>/ and /en/projects/<id>/. Project detail pages do not require JavaScript. Development server does not generate these static routes; use npm run build:local and npm run preview to review them. Software projects are separated from website concepts. Set reviewed: true only after real images and descriptions are approved; incomplete pages remain noindex and are excluded from sitemap.xml. Canonical origin follows the published CNAME vexorastudio.ir. Home hydration preserves the existing language preference. The Vite SSR bundle is temporary and not deployed.

## Motion system
GSAP + ScrollTrigger: one intro sequence and restrained once-only viewport reveals. Lenis: optional desktop wheel smoothing; native touch, anchors, keyboard, and history remain intact. Native same-origin cross-document View Transitions: 180ms exit, 360ms entry with normal navigation fallback. Gallery filter: short exit and entry. No loading mask or required JS for content. Respect reduced motion, avoid smooth scrolling in dialogs, and do not animate every hover. Shared motion module src/motion.js is lazily loaded on home and static case studies.

## Fancybox (staging)
The official @fancyapps/ui v6 package replaces the native lightbox. Gallery groups are scoped to each project or the currently rendered filtered collection. Original image links work without JavaScript. The same delegated integration loads on static case study pages. Lenis ignores Fancybox overlays. Fancybox v6 is commercial software: https://fancyapps.com/pricing/. Development/staging evaluation is permitted; obtain the applicable license before merging and publishing to production. No license purchase or approval is assumed.

## React Bits and ordered reveals
The previous weak ScrollTrigger reveal is replaced by the Motion package's DOM animation API (motion/mini) so the same engine runs on hydrated React and independent static project pages. One IntersectionObserver collects visible elements; batches are sorted top-to-bottom, then DOM/reading order within each row, with 85ms stagger capped at 340ms. Elements reveal from opacity 0 and translateY(30px) over 640ms, once. Dynamic filter results are discovered automatically. Reduced motion, keyboard focus, history/anchor restoration, and skipped elements are handled without making SSR content dependent on JS. GSAP remains for filter transitions and Lenis ticker, CSS View Transitions for navigation. React Bits sources retained unchanged: Magnet on hero CTA, SpotlightCard on service cards, GradientText on contact heading, SideRays behind contact (not behind portfolio imagery). 

## Actual portfolio content (December 2026)
Three client websites, five software projects, five original renders; 16 supplied images plus 5 render thumbnails. Actual project entries are in src/portfolio-actual.js. Pending concepts remain in the data but are omitted from the homepage. Upload the prepared image bundle into public/assets/portfolio/ before merging this branch. Sensitive financial and industrial fields in screenshot copies have been redacted; review them before public deployment. Website pages are indexable; software pages remain noindex pending review. Run npm run check and npm run build after adding the assets.

## Services and case studies
Bilingual services pages are generated at `/services/` and `/en/services/`. The service content in `src/services.js` is original, with client benefits, deliverables, relevant projects and collaboration steps. Native scroll-snap carousels share `src/carousel.js`, support RTL, touch, arrow keys and manual buttons, with no autoplay. Three columns on desktop, two on tablet and one on mobile. Case studies emphasize project highlights in separate cards. Render captions are visible only inside Fancybox.

## Visual services redesign
Use existing portfolio photography and screenshots, a clearly conceptual SEO workflow graphic, an asymmetric image-led service grid and compact why-Vexora feature. Dedicated service pages use alternating media/copy blocks, native details disclosure for full service scope, bilingual static HTML and linked projects. No new fabricated imagery or claimed metrics. Keep both services routes and the original source content.

## VEXORA color and icon system
60/30/10 is used as a design heuristic: warm ivory #F4F1EA dominant, warm secondary surfaces #E7E1D7 and ink #202427, primary teal #0F766E for actions and interactive states, restrained copper #C47A3A for emphasis (darker #8B4B1F for text). Dark teal #183B39 anchors conversion sections. Original line SVG icons shared across React and generated HTML; six lightweight service illustrations in public/assets/services, existing portfolio imagery remains in service detail pages. The SEO illustration is conceptual, not a performance claim.

## Responsive polish
Persian uses bundled OFL Vazirmatn Variable until licensed Yekan is supplied. Compact mobile service tiles, horizontal software cards, stacked tablet service features, header contact CTAs, shorter mobile motion and simplified mobile Fancybox toolbar. Desktop portfolio remains three columns. Real-browser QA is required for final visual acceptance.

## Embla portfolio carousel
Embla 8.6.0 (the engine used by shadcn/ui) controls all render and case-study carousels through a shared DOM adapter, preserving static HTML. Supports RTL, swipe, mouse drag, snap navigation, pagination and reduced motion. Software cards share the website card visual system with scope tags and one project CTA. Native scrolling is a fallback only before initialization.

## Project experience redesign
Edge-to-edge card images, unfiltered Embla render gallery, full-width Why Vexora after hero, expanded contact with corrected Instagram handle. Static service and project pages have shared navigation, native mobile menu and BreadcrumbList structured data. Project hero uses full-width primary color and existing cover image; capability cards use conceptual SVG illustrations mapped to the relevant work type, not invented screenshots.

## Warm brand identity and footer
Primary burnt orange #C2410C, amber accent #F2A43A, cream #FFF6E9, coffee #42271E. Replaces teal in the visible UI, effects, favicon and all ten service/capability SVGs. Portfolio photographs are unchanged. Shared footer data powers the home, service and project pages in both languages, with responsive columns and existing contact links.

## Navy and amber palette trial
Requested base palette: #000000, #14213D, #FCA311, #E5E5E5, #FFFFFF. White canvas, navy structure, black text, amber actions with black labels. Derived shades used for hover and subtle surfaces. Retains the shared footer. Warm palette remains available in the previous commit for comparison.

## Navy illustrations and deep amber accent
Accent: rgb(170 98 9), #AA6209. White labels on accent actions (contrast 4.71:1), white text on navy sections. All ten service/capability SVGs use navy, navy tints and neutral white/gray only. The previous palette remains in Git history.

## Balanced illustration colors
All ten SVG illustrations use navy outlines, cool gray and pale blue surfaces, warm sand (#EAD8BD) and limited deep amber (#AA6209) highlights. Color is assigned to meaningful visual elements rather than applied as a global recolor. UI palette remains unchanged.
