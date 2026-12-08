// Original, shared 24px line icons (Lucide-style geometry); inline SVG, no runtime dependency.
export const iconPaths={
  "web": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4M3 8h18\"/>",
  "seo": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5M7 12l3-3 2 2 2-3\"/>",
  "software": "<rect x=\"3\" y=\"3\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M9 6h7a2 2 0 0 1 2 2v7M6 9v9h9\"/>",
  "visual": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M10 10v10M13 14h5M13 17h3\"/>",
  "3d": "<path d=\"m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9\"/>",
  "ceramic": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M12 3v18M3 12h18\"/>",
  "integrate": "<path d=\"m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5\"/>",
  "industry": "<path d=\"M3 21V10l6 3V7l6 4V3h4l2 18H3ZM7 17h2m4 0h2m3 0h1\"/>",
  "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
  "collaborate": "<path d=\"M3 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM6 10h8M6 13h5\"/>",
  "discover": "<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m14.5 14.5 6 6M10 7v6M7 10h6\"/>",
  "design": "<path d=\"m4 16 12-12 4 4L8 20l-5 1 1-5ZM13 7l4 4M4 16l4 4\"/>",
  "build": "<path d=\"m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"/>",
  "deliver": "<path d=\"M4 12h16M14 6l6 6-6 6M4 5v14\"/>",
  "check": "<path d=\"m5 12 4 4L19 6\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>"
};
export const reasonIcons=['integrate','industry','target','collaborate'];
export const processIcons=['discover','design','build','deliver'];
export function iconMarkup(id){return '<svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(iconPaths[id]||iconPaths.check)+'</svg>'}
export function highlightIcon(project,index){const map={rafel:['web','seo','software','3d','ceramic','visual'],hakvan:['web','ceramic','visual','3d'],impiana:['web','ceramic','visual','3d']};return map[project]?.[index]||'check'}
