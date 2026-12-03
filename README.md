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

- **Look:** modern SaaS: soft aurora gradients, glass cards with cursor-following spotlight borders, bento grids, a floating-glass navbar with a services mega-menu, gradient accent text
- **Colour:** neutral ramp + one indigo→violet brand gradient. Light: paper `#F7F8FC`, ink `#0A0E1F`, accent `#4F46E5`. Dark: paper `#05070F`, accent `#8B93FF`. Edit the tokens at the top of `src/app/globals.css`
- **Type:** Inter (display + body), JetBrains Mono (labels)
- **Motion:** Lenis inertial scrolling synced to GSAP · ScrollTrigger timeline · pointer-tilt hero · CSS reveals. `prefers-reduced-motion` disables all of it
- **Page sections:** hero + product mock → tech marquee → pillars → services bento → scroll timeline → engagement models → lab → team → FAQ → CTA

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
