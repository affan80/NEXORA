"use client";
import { useEffect, useState } from "react";

/** The visitor's local time, ticking. Renders a placeholder on the server. */
export function LocalTime({ className = "", zone = true }: { className?: string; zone?: boolean }) {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    let off = "";
    try {
      off = new Intl.DateTimeFormat("en-GB", { timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? "";
    } catch {}
    const f = () => setT(`${time.format(new Date())}${zone && off ? ` ${off}` : ""}`);
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, [zone]);
  return <span className={`num ${className}`}>{t}</span>;
}
