"use client";
import { useState } from "react";
import { site } from "@/content/site";

/** Email as a mailto link plus a one-click copy (falls back to mailto if the clipboard is blocked). */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
  return (
    <span className={`inline-flex items-baseline gap-3 ${className}`}>
      <a href={`mailto:${site.email}`} className="lnk">{site.email}</a>
      <button type="button" onClick={copy} className="hud text-fg-3 transition-colors hover:text-fg">
        <span aria-live="polite">[{copied ? "Copied ✓" : "Copy"}]</span>
      </button>
    </span>
  );
}
