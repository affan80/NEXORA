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

- **Colour:** one hue only (slate-ice, ~222°). Light: paper `#E8EBF0`, ink `#121826`, accent `#44516F`. Dark: paper `#0D111A`, ink `#E4E8F0`, accent `#9FAAC4`. Edit the tokens at the top of `src/app/globals.css`
- **Type:** Space Grotesk (display + body), JetBrains Mono (HUD labels). Inspired by the cold, blueprint-to-solid feel of igloo.inc
- **Principles:** oversized editorial type · masked line reveals · section colour changes as "scenes" · sticky stacking cards · one custom animated visual (five disciplines → one core) · restraint with motion
- **Motion:** GSAP for hero, page curtain and scroll text; CSS for reveals and sticky stacks. No custom cursor (usability) and no WebGL (weight). `prefers-reduced-motion` disables all of it.
- **Headline options:** "Ideas deserve better engineering." (used) · "Built properly, by five." · "Five minds. One build." · "Make it work. Make it last." · "We make technology matter."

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
