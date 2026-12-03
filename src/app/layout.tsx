import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { TransitionLayer } from "@/components/TransitionLayer";
import { Cursor } from "@/components/Cursor";

// One normal-width grotesk for everything (display + text), mixed case.
const display = Host_Grotesk({ variable: "--f-display", subsets: ["latin"], display: "swap" });
// Martian Mono (narrowed via wdth) for every HUD label.
const mono = Martian_Mono({ variable: "--f-mono", subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#05070d", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  sameAs: site.socials.map((s) => s.href),
};

// Runs before paint: JS flag, theme (night is the art-directed default), skip boot sequence on repeat visits.
const boot =
  "var d=document.documentElement;d.classList.add('js');try{d.dataset.theme=localStorage.getItem('theme')||'dark';if(sessionStorage.getItem('nx-boot'))d.classList.add('booted')}catch(e){d.dataset.theme='dark'}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="hud sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[210] focus:bg-fg focus:px-4 focus:py-3 focus:text-bg">
          Skip to content
        </a>
        <SmoothScroll />
        <Preloader />
        <TransitionLayer />
        <Header />
        <div className="page">
          <main id="main">{children}</main>
        </div>
        <Footer />
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
