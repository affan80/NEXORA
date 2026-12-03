# NEXORA — studio website

Static, fast, editable. Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · GSAP · Lucide.

## Run it

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
npx serve out                # preview the production build
```

## Edit the content (no UI code needed)

| File | What it controls |
|---|---|
| `src/content/site.ts` | Company name, email, socials, nav, form endpoint, `showPlaceholderNotices` |
| `src/content/services.ts` | The 8 services and their detail pages (add one = new page automatically) |
| `src/content/team.ts` | The five members. Put photos in `public/team/` and set `photo` |
| `src/content/lab.ts` | Lab entries. `status` is a closed set so concepts can't pose as products |
| `src/content/process.ts` | The six-step process |

## Contact form

Static sites have no server, so the form posts JSON to `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree, Getform, or any compatible endpoint). It has validation, loading, success and error states and a honeypot field. With no endpoint set it runs in **demo mode** and clearly says nothing was sent. No secret keys exist in client code. If you later need a private API key (e.g. Resend), host a small serverless function and point the endpoint at it.

## Deploy

`npm run build` produces `./out`. Upload to any static host:
- **Vercel / Netlify / Cloudflare Pages:** import the repo, build command `npm run build`, output directory `out`. Set the env vars in the dashboard.
- **GitHub Pages / S3 / any web server:** serve the `out` folder.

## Design system (short)

- **Concept:** one core, five parts. The logo is a segmented "N" of five bars (one per discipline; geometry in `src/content/mark.ts`). The hero renders that N as a step-cut ice diamond (three.js, physical transmission + dispersion): it assembles on load, breaks into five labelled floating crystals on scroll, and re-forms for "Five disciplines. One core." Everything else is quiet instrumentation: section indices, hairlines, mono labels.
- **Type:** Host Grotesk for everything (mixed case, weight 500 headings, tight tracking) and Martian Mono for small uppercase labels. One family + one mono, calm scale.
- **Colour:** deep blue-black surfaces (`#05070d` / `#0b0f1a`, strokes `#151a28`), frost text `#dfe3ee`, one signal blue (`#2d63f0` fills, `#9db8ff` text accents). Day theme mirrors it on `#eef0f4`. Tokens live at the top of `src/app/globals.css`; the 3D palette in `src/components/core/core.ts`.
- **Motion:** Lenis smooth scroll on GSAP's ticker, ScrollTrigger-pinned hero, boot sequence (once per session), five-shutter page transitions, decoding text on hover, magnetic round CTA, cursor-following spec card on the capabilities index, odometer process, footer revealed from behind the page. `prefers-reduced-motion` turns all of it off (static core, no pinning, no preloader).
- **Credits:** bracket/roll button ideas drew on Uiverse.io (MIT) patterns; mood references igloo.inc (Awwwards Site of the Year 2024) and katana.network.

## Honesty rules built in
No invented clients, testimonials, stats or products. Lab statuses are `Concept | Prototype | In progress | Internal use | Open source`. Sample entries are flagged "Sample entry" while `showPlaceholderNotices` is true.

## Information still required from the company
1. Final company name, legal entity and logo
2. Real contact email, location (optional) and social links
3. Five members: names, photos, roles, bios, tech, GitHub, LinkedIn
4. Real Lab entries (replace samples; link repos only if they exist)
5. Form delivery provider and endpoint
6. Production domain
7. Legal review of Privacy and Terms (bracketed gaps: provider, retention, jurisdiction, dates)
8. Budget ranges you actually want in the form (currently ₹/$ example bands)
9. Confirmation of service wording and the tool lists on each service page
10. Analytics choice (none installed)

## Testing results
See `qa/TESTING.md`. Screenshots in `qa/screenshots/`. Re-run: `npx serve out -l 4173` then `node qa/shoot.mjs`.
