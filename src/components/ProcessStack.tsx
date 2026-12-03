"use client";
import { useEffect, useRef, useState } from "react";
import { process_ } from "@/content/process";
import { Scramble } from "./Scramble";

/** Process as an instrument: a sticky odometer rolls to the step in the middle of the screen. */
export function ProcessStack() {
  const [a, setA] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setA(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[20vh]">
          <p className="hud text-fg-3">Step</p>
          <p className="num mt-2 flex text-[clamp(7rem,17vw,19rem)] font-light leading-[0.84] tracking-[-0.06em]" aria-hidden="true">
            <span>0</span>
            <span className="odo">
              <span className="odo-col" style={{ transform: `translateY(${-a * 0.84}em)` }}>
                {process_.map((s) => <span key={s.n}>{s.n.slice(1)}</span>)}
              </span>
            </span>
          </p>
          <div className="mt-6 flex items-center gap-4">
            <ol className="flex gap-1">{process_.map((s, i) => <li key={s.n} className={`h-[2px] w-7 transition-colors duration-500 ${i <= a ? "bg-ice" : "bg-rule-2"}`} />)}</ol>
            <p className="hud text-fg-2"><Scramble key={a} text={process_[a].title} /></p>
          </div>
        </div>
      </div>
      <ol className="lg:col-span-6 lg:col-start-7">
        {process_.map((s, i) => (
          <li
            key={s.n}
            ref={(el) => { items.current[i] = el; }}
            data-i={i}
            className={`border-t border-rule py-10 transition-opacity duration-700 last:border-b md:py-16 ${a === i ? "lg:opacity-100" : "lg:opacity-30"}`}
          >
            <p className="hud text-fg-3">Step {s.n} / 06</p>
            <h3 className="t-h2 mt-5">{s.title}</h3>
            <p className="t-body mt-5 max-w-[40ch]">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
