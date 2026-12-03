"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Lockup } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LocalTime } from "./LocalTime";

const links = nav.filter((n) => n.href !== "/" && n.href !== "/contact/");

/** Logo left · capsule nav centre · pill CTAs right (Katana-style). */
export function Header() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null); // closes itself on navigation
  const open = openAt === pathname;
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpenAt(null); btn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-fg">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-bg via-bg/85 to-transparent" />
        <div className="wrap relative flex h-[5.25rem] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} home`} className="flex items-center"><Lockup className="text-[1.1rem]" /></Link>

          <nav aria-label="Primary" className="capsule absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 p-1 lg:flex">
            {links.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="rounded-full px-4 py-2 text-[0.9rem] font-medium text-fg-2 transition-colors hover:text-fg aria-[current=page]:bg-bg-2 aria-[current=page]:text-fg"
              >
                {n.label}
              </Link>
            ))}
            <span className="mx-1 h-5 w-px bg-rule-2" aria-hidden="true" />
            <span className="pr-2"><ThemeToggle /></span>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/contact/" className="hb hb-ice !h-10 !px-5 max-sm:!hidden">Start a project</Link>
            <Link href="/services/" className="hb !h-10 !px-5 max-lg:!hidden">Capabilities</Link>
            <button ref={btn} onClick={() => setOpenAt(open ? null : pathname)} aria-expanded={open} aria-controls="menu" className="hb !h-10 !px-5 lg:!hidden">
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className="menu fixed inset-0 z-[45] overflow-y-auto bg-bg-2 text-fg lg:hidden" aria-hidden={!open} inert={!open}>
        <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-8 pt-28">
          <nav aria-label="Mobile">
            <ul>
              {nav.map((n, i) => (
                <li key={n.href} className="border-b border-rule">
                  <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className="flex items-baseline justify-between py-3 aria-[current=page]:text-ice">
                    <span className="ln"><span className="t-h2 block" style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}>{n.label}</span></span>
                    <span className="hud text-fg-3">0{i}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-5">
            <ThemeToggle />
            <div className="hud space-y-2 text-fg-2">
              <a href={`mailto:${site.email}`} className="block">{site.email}</a>
              <div className="flex gap-6">{site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}</div>
              <p className="text-fg-3">Local <LocalTime /></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
