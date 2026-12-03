"use client";
import { useEffect } from "react";

/** Re-mounts on every navigation (while the shutters cover the screen): reset scroll. */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}
