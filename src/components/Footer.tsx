import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="wrap pb-6 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="serif text-3xl leading-tight md:text-4xl">{site.tagline}</p>
            <a href={`mailto:${site.email}`} className="ul mt-8 inline-block text-xl font-semibold">{site.email}</a>
            {site.location && <p className="mono mt-3 text-paper/60">{site.location}</p>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
            <div>
              <h2 className="mono mb-4 text-paper/50">Explore</h2>
              <ul className="space-y-2">{nav.map((n) => (<li key={n.href}><Link className="ul" href={n.href}>{n.label}</Link></li>))}</ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h2 className="mono mb-4 text-paper/50">Services</h2>
              <ul className="space-y-2">{services.map((s) => (<li key={s.slug}><Link className="ul" href={`/services/${s.slug}/`}>{s.title}</Link></li>))}</ul>
            </div>
            <div>
              <h2 className="mono mb-4 text-paper/50">Elsewhere</h2>
              <ul className="space-y-2">
                {site.socials.map((s) => (<li key={s.label}><a className="ul" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>))}
                <li><Link className="ul" href="/privacy/">Privacy</Link></li>
                <li><Link className="ul" href="/terms/">Terms</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="display mt-20 select-none text-[clamp(2.88rem,13.34vw,13.0rem)] leading-[0.75] text-paper/95" aria-hidden="true">
          {site.name}<span className="text-ember">.</span>
        </div>
        <p className="mono mt-8 flex flex-wrap justify-between gap-2 border-t border-paper/15 pt-5 text-paper/50">
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span>Five people. Many disciplines.</span>
        </p>
      </div>
    </footer>
  );
}
