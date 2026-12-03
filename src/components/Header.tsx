"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { serviceIcons } from "./serviceIcons";
import { ThemeToggle } from "./ThemeToggle";

const links = nav.filter((n) => n.href !== "/");

export function Header() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);   // mobile drawer (closes on navigation)
  const [megaAt, setMegaAt] = useState<string | null>(null);   // services dropdown (closes on navigation)
  const [scrolled, setScrolled] = useState(false);
  const open = openAt === pathname;
  const mega = megaAt === pathname;
  const btn = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null); setMegaAt(null); if (open) btn.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href);
  const showMega = (v: boolean) => { clearTimeout(closeTimer.current); if (v) setMegaAt(pathname); else closeTimer.current = setTimeout(() => setMegaAt(null), 120); };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4 ${scrolled || open ? "border-line bg-paper/75 shadow-[0_10px_40px_-18px_rgba(10,14,31,0.35)] backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
        <Link href="/" className="flex items-center gap-2.5 pl-1" aria-label={`${site.name} home`}>
          <span className="grid h-8 w-8 place-items-center rounded-[0.6rem] bg-gradient-to-br from-ember to-[var(--ember-2)] text-[0.95rem] font-bold text-white shadow-[0_6px_18px_-6px_var(--ember)]" aria-hidden="true">N</span>
          <span className="display text-[1.15rem] tracking-tight">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {links.map((n) =>
            n.href === "/services/" ? (
              <div key={n.href} className="relative" onPointerEnter={() => showMega(true)} onPointerLeave={() => showMega(false)}>
                <Link href={n.href} className="nav-link inline-flex items-center gap-1" aria-expanded={mega} aria-haspopup="true" aria-current={isActive(n.href) ? "page" : undefined} onFocus={() => showMega(true)}>
                  {n.label}<ChevronDown size={14} className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} aria-hidden="true" />
                </Link>
                <div data-open={mega} className="mega absolute left-1/2 top-full w-[40rem] -translate-x-1/2 pt-3" inert={!mega}>
                  <div className="rounded-2xl border border-line bg-paper/95 p-3 shadow-[0_30px_80px_-20px_rgba(10,14,31,0.45)] backdrop-blur-2xl">
                    <ul className="grid grid-cols-2 gap-1">
                      {services.map((s) => {
                        const Icon = serviceIcons[s.slug];
                        return (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}/`} className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-ink/[0.05]" onBlur={() => showMega(false)}>
                              <span className="icon-tile !h-10 !w-10 shrink-0 transition-transform duration-300 group-hover:scale-105"><Icon size={18} aria-hidden="true" /></span>
                              <span><span className="block text-[0.92rem] font-semibold tracking-tight">{s.title}</span><span className="mt-0.5 block text-[0.8rem] leading-snug opacity-60">{s.short.split(",")[0].replace(/\.$/, "")}</span></span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link href="/services/" className="mt-2 flex items-center justify-between rounded-xl bg-ink/[0.04] px-4 py-3 text-sm font-medium transition-colors hover:bg-ink/[0.08]">
                      Explore all services <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : n.href === "/contact/" ? null : (
              <Link key={n.href} href={n.href} className="nav-link" aria-current={isActive(n.href) ? "page" : undefined}>{n.label}</Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contact/" className="btn btn-solid btn-sm max-sm:!hidden">Start a project <ArrowRight size={15} aria-hidden="true" /></Link>
          <button ref={btn} onClick={() => setOpenAt(open ? null : pathname)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} className="tt lg:!hidden">
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="site-menu" className="drawer mx-auto mt-2 max-w-[1280px] overflow-y-auto rounded-2xl border border-line bg-paper/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden" style={{ maxHeight: "calc(100svh - 5.5rem)" }} aria-hidden={!open} inert={!open}>
        <ul className="space-y-1">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={n.href === "/" ? (pathname === "/" ? "page" : undefined) : isActive(n.href) ? "page" : undefined} className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors hover:bg-ink/[0.05] aria-[current=page]:bg-ink/[0.06]">
                {n.label}<span className="mono opacity-50">{n.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact/" className="btn btn-solid mt-3 w-full">Start a project <ArrowRight size={16} aria-hidden="true" /></Link>
        <div className="mono mt-4 flex flex-wrap gap-x-6 gap-y-2 px-1 opacity-60">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.socials.map((s) => (<a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>))}
        </div>
      </div>
    </header>
  );
}
