import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { CopyEmail } from "./CopyEmail";
import { LocalTime } from "./LocalTime";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";

/** Closing block + link columns over a soft signal glow. Revealed from behind the page on desktop. */
export function Footer() {
  const col = "hud mb-5 text-fg-3";
  const item = "text-[0.95rem] text-fg-2 transition-colors hover:text-fg";
  return (
    <footer className="footer-reveal relative overflow-hidden border-t border-rule bg-bg-2 text-fg">
      <div className="footer-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative flex min-h-[80svh] flex-col justify-between gap-20 pb-8 pt-24 md:pt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="hud text-fg-3">Start here</p>
            <p className="t-h1 mt-6 max-w-[14ch]">Have an idea worth <span className="text-ice">engineering?</span></p>
            <p className="t-body mt-6 max-w-[40ch]">Tell us what you’re building. We read every enquiry, and if we’re not the right fit we’ll say so.</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
              <Link href="/contact/" className="hb hb-ice">Start a project <span className="arr">→</span></Link>
              <CopyEmail className="text-[0.98rem]" />
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:col-start-8">
            <div>
              <h2 className={col}>Company</h2>
              <ul className="space-y-3">{nav.map((n) => <li key={n.href}><Link href={n.href} className={item}>{n.label}</Link></li>)}</ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className={col}>Capabilities</h2>
              <ul className="space-y-3">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`} className={item}>{s.title}</Link></li>)}</ul>
            </div>
            <div>
              <h2 className={col}>Connect</h2>
              <ul className="space-y-3">
                {site.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>{s.label} ↗</a></li>)}
                <li><Link href="/privacy/" className={item}>Privacy</Link></li>
                <li><Link href="/terms/" className={item}>Terms</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-rule pt-6 text-[0.88rem] text-fg-3">
          <span className="flex items-center gap-3 text-fg-2"><Logo className="h-[18px] w-[18px]" /><span className="font-semibold tracking-[0.14em] text-fg">{site.name}</span></span>
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span className="hud">Local <LocalTime /></span>
          <BackToTop className="transition-colors hover:text-fg" />
        </div>
      </div>
    </footer>
  );
}
