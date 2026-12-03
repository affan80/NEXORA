# Testing results

- `npm run build`: passes, 21 static pages (9 routes + 8 service pages + sitemap, robots, 404)
- `tsc --noEmit`: clean
- Playwright (Chromium) over 9 routes × 5 viewports (1440, 1280, 820, 390, 320): 45 checks
  - Console errors / page errors: none
  - Horizontal overflow: 1 found (320px, long service titles) → fixed, re-verified 0 at 320 and 390
- Visual review: desktop + mobile full-page screenshots for every route in `qa/screenshots/`
- Found and fixed during review: header invisible on light sections (blend mode), hero headline covering a node, menu taller than viewport
- Not yet done (honest list): keyboard/screen-reader pass with real assistive tech, Lighthouse run, real-device testing, form tested against a live endpoint (demo mode only)
