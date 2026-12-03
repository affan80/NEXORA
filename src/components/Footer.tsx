import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { CopyEmail } from "./CopyEmail";
import { LocalTime } from "./LocalTime";
import { BackToTop } from "./BackToTop";
import { Lockup } from "./Logo";

/** Closing block + link columns over a soft signal glow. Revealed from behind the page on desktop. */
export function Footer() {
  const col = "hud mb-5 text-fg-3";
  const item = "text-[0.95rem] text-fg-2 transition-colors hover:text-fg";
  return (
    <footer className="footer-reveal relative overflow-hidden border-t border-rule bg-bg-2 text-fg">
      <div className="footer-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative flex flex-col justify-between gap-16 pb-8 pt-20 md:pt-24">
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
          <Lockup className="text-[1rem] text-fg" />
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span className="hud">Local <LocalTime /></span>
          <BackToTop className="transition-colors hover:text-fg" />
        </div>
      </div>
      {/* Heavy wordmark, cropped by the page edge, over the glow (after Katana's footer) */}
      <p aria-hidden="true" className="relative -mb-[2.6vw] mt-6 select-none overflow-hidden whitespace-nowrap text-center text-[20vw] font-extrabold uppercase leading-[0.8] tracking-[-0.035em] text-[var(--wordmark)]">
        {site.name}
      </p>
    </footer>
  );
}
