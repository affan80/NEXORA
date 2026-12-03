import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="on-ink relative overflow-hidden bg-ink text-paper">
      <div className="aurora" aria-hidden="true"><i /><i /></div>
      <div className="grid-bg opacity-60" aria-hidden="true" />
      <div className="wrap relative pb-8 pt-20 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${site.name} home`}>
              <span className="grid h-9 w-9 place-items-center rounded-[0.7rem] bg-gradient-to-br from-ember to-[var(--ember-2)] font-bold text-white" aria-hidden="true">N</span>
              <span className="display text-2xl">{site.name}</span>
            </Link>
            <p className="lead mt-5 max-w-sm">{site.tagline} Software, security, AI, cloud and design from one team of five.</p>
            <a href={`mailto:${site.email}`} className="btn mt-7">{site.email} <ArrowUpRight size={16} aria-hidden="true" /></a>
            {site.location && <p className="mono mt-4 opacity-60">{site.location}</p>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
            <div>
              <h2 className="mono mb-5 opacity-50">Company</h2>
              <ul className="space-y-3 text-[0.95rem]">{nav.map((n) => (<li key={n.href}><Link className="opacity-80 transition-opacity hover:opacity-100" href={n.href}>{n.label}</Link></li>))}</ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h2 className="mono mb-5 opacity-50">Services</h2>
              <ul className="space-y-3 text-[0.95rem]">{services.map((s) => (<li key={s.slug}><Link className="opacity-80 transition-opacity hover:opacity-100" href={`/services/${s.slug}/`}>{s.title}</Link></li>))}</ul>
            </div>
            <div>
              <h2 className="mono mb-5 opacity-50">Connect</h2>
              <ul className="space-y-3 text-[0.95rem]">
                {site.socials.map((s) => (<li key={s.label}><a className="opacity-80 transition-opacity hover:opacity-100" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>))}
                <li><Link className="opacity-80 transition-opacity hover:opacity-100" href="/privacy/">Privacy</Link></li>
                <li><Link className="opacity-80 transition-opacity hover:opacity-100" href="/terms/">Terms</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="display mt-16 select-none bg-gradient-to-b from-paper/25 to-transparent bg-clip-text text-center text-[clamp(3rem,16vw,15rem)] leading-[0.8] tracking-[-0.06em] text-transparent" aria-hidden="true">{site.name}</div>
        <p className="mono mt-8 flex flex-wrap justify-between gap-2 border-t border-line pt-5 opacity-60">
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span>Five people. Many disciplines.</span>
        </p>
      </div>
    </footer>
  );
}
