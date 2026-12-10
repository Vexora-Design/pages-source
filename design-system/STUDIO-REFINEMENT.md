# Vexora Studio — Taste + Emil refinement

## Sources
- [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md), including motion reference.
- [Emil Design Engineering](https://github.com/emilkowalski/skills/blob/5feb47473c2b4f0b160c7d82f5361e0669e6864f/skills/emil-design-eng/SKILL.md).

The studio is a service business with a software and ceramic portfolio. Lead with the real work, not decorative effects. One prominent website project and two supporting entries create a hierarchy; software projects use a consistent, flatter grid. Images remain uncropped inside their frames. Keep actual contact details and the existing user-requested carousel and direct project navigation, even where generic skill defaults differ.

## Motion budget
| Surface | Decision |
|---|---|
| Hero | Once-only 420ms entrance, 55ms stagger; shorter on mobile |
| Work mosaic | One restrained visual moment |
| Portfolio scrolling | Native; no repeated card reveals |
| Press | 120ms, scale .97 |
| Hover | 180ms; service illustrations 260ms, fine pointers only |
| Page navigation | 140ms exit / 260ms entry; normal navigation fallback |
| Reduced motion | No decorative reveal or press transforms |
| Contact | Static color, no animated gradient or shader |

No new dependencies. Remove unused Lenis dependency. Existing project images, gallery, footer, language behavior, routing and assets remain intact. Remove homepage Magnet, Spotlight, GradientText and SideRays usage without deleting the vendored components.

## Skills and validation
Run `npm run skills:install` in a local Codex checkout to install both upstream skills with their supporting files. This is intentionally opt-in and not part of the production build. The current patch uses the retrieved skill guidance, not the full upstream automated gate.

Run `npm install`, `npm run check`, `npm run build:local`. Review the home, service and project pages at 390, 768, 1024 and 1440px in both languages; verify keyboard, reduced motion, link navigation and full image frames. Browser screenshots and the upstream Taste gate are not asserted by source-only checks.

## Browser regression checks
CI installs Playwright only after the production build and serves that built output on localhost. The regression script checks 390, 768, 1024 and 1440px, Persian and English home, Persian services and project pages, image loading, horizontal overflow, menu open/close/focus restoration, direct project navigation, reduced-motion and uncaught browser errors. Full-page screenshots are uploaded as CI artifacts; automated smoke checks do not replace human visual review or the full upstream Taste gate.
