"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  // menu is open only for the path it was opened on, so navigating closes it
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenAt((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const first = useRef<HTMLAnchorElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${open ? "on-ink text-paper" : "border-b border-ink/10 bg-paper/80 text-ink backdrop-blur-md"}`}>
      <div className={`wrap flex items-center justify-between py-3 `}>
        <Link href="/" className="display text-2xl tracking-tight" aria-label={`${site.name} home`}>
          {site.name}<span className="text-ember">.</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/contact/" className="mono hidden rounded-full border border-current px-5 py-3 transition-colors hover:bg-ink hover:text-paper sm:inline-block">
            Start a project
          </Link>
          <button
            ref={btn}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="mono flex items-center gap-3 rounded-full border border-current px-5 py-3"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="relative block h-2.5 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="site-menu" className="menu-panel on-ink fixed inset-0 -z-10 overflow-y-auto bg-ink text-paper" aria-hidden={!open} inert={!open}>
        <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-8 pt-28">
          <nav aria-label="Primary">
            <ul className="navlist">
              {nav.map((n, i) => (
                <li key={n.href} className="border-b border-paper/15">
                  <Link
                    ref={i === 0 ? first : undefined}
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="navitem flex items-baseline justify-between gap-4 py-2 md:py-3"
                  >
                    <span className="flex items-baseline gap-4 md:gap-8">
                      <span className="mono w-6 text-paper/50">{String(i).padStart(2, "0")}</span>
                      <span className="ln"><span style={{ "--d": `${i * 0.06}s` } as React.CSSProperties} className="display block text-[clamp(2.4rem,min(9vw,11.5vh),8rem)]">{n.label}</span></span>
                    </span>
                    <span className="serif hidden text-2xl text-paper/60 sm:block">{n.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Link href="/contact/" className="btn btn-ember w-fit text-lg">Start a project →</Link>
            <div className="mono flex flex-wrap gap-x-8 gap-y-3 text-paper/70">
              <a href={`mailto:${site.email}`} className="ul">{site.email}</a>
              {site.socials.map((s) => (<a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ul">{s.label}</a>))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
