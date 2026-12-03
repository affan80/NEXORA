"use client";
import { useRef, useState } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";

type Values = Record<string, string>;
type Errors = Partial<Record<string, string>>;
type Status = "idle" | "loading" | "success" | "error";

const budgets = ["Not sure yet", "Under ₹2 lakh / $2.5k", "₹2–8 lakh / $2.5–10k", "₹8–25 lakh / $10–30k", "₹25 lakh+ / $30k+"];
const timelines = ["Flexible", "Within 1 month", "1–3 months", "3–6 months", "6+ months"];

export function validate(v: Values): Errors {
  const e: Errors = {};
  if ((v.name ?? "").trim().length < 2) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v.email ?? "").trim())) e.email = "Enter a valid email address, e.g. name@company.com.";
  if ((v.country ?? "").trim().length < 2) e.country = "Which country are you in?";
  if (!v.service) e.service = "Choose at least one service (or “Not sure yet”).";
  if ((v.message ?? "").trim().length < 20) e.message = "A couple of sentences please (at least 20 characters).";
  return e;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [msg, setMsg] = useState("");
  const [count, setCount] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const demo = !site.formEndpoint;

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Values;
    if (data.website) return; // honeypot
    data.service = fd.getAll("service").join(", ");
    const errs = validate(data);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) { form.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus(); return; }

    setStatus("loading");
    try {
      if (demo) await new Promise((r) => setTimeout(r, 1400));
      else {
        const res = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      }
      setStatus("success");
      form.current?.reset();
      setCount(0);
    } catch {
      setMsg(`Something went wrong sending that. Please try again, or email us at ${site.email}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="py-6">
        <p className="hud text-ice">{demo ? "> Demo mode · nothing was sent" : "> Transmission received"}</p>
        <h3 className="t-h2 mt-6">Thank you.</h3>
        <p className="t-body mt-5 max-w-[40ch]">
          {demo ? "The form works, but no delivery endpoint is configured yet, so this enquiry was not delivered anywhere." : "We have your enquiry and will reply by email."}
        </p>
        <button onClick={() => setStatus("idle")} className="hb mt-10">Send another <span className="arr">→</span></button>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const props = (k: string) => ({ name: k, id: k, placeholder: " ", "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-e` : undefined } as const);
  const Err = (k: string) => (err(k) ? <p id={`${k}-e`} className="hud mt-2 text-[var(--err)]">{err(k)}</p> : null);
  const Field = (k: string, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}, req = false) => (
    <div>
      <div className="fld">
        <input {...props(k)} {...extra} />
        <label htmlFor={k}>{label}{req && <span className="text-ice"> *</span>}</label>
        <span className="scan" aria-hidden="true" />
      </div>
      {Err(k)}
    </div>
  );

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-busy={status === "loading"} className="space-y-9">
      <div className="grid gap-x-8 gap-y-9 md:grid-cols-2">
        {Field("name", "Name", { autoComplete: "name" }, true)}
        {Field("email", "Email", { type: "email", autoComplete: "email" }, true)}
        {Field("company", "Company", { autoComplete: "organization" })}
        {Field("country", "Country", { autoComplete: "country-name" }, true)}
      </div>

      <fieldset aria-describedby={err("service") ? "service-e" : undefined}>
        <legend className="hud mb-4 text-fg-3">Services required <span className="text-ice">*</span> <span className="normal-case">(pick any)</span></legend>
        <div className="flex flex-wrap gap-2">
          {[...services.map((s) => s.title), "Not sure yet"].map((t) => (
            <label key={t} className="chip"><input type="checkbox" name="service" value={t} /><span>{t}</span></label>
          ))}
        </div>
        {Err("service")}
      </fieldset>

      <div>
        <div className="fld">
          <textarea {...props("message")} rows={4} maxLength={2000} onChange={(e) => setCount(e.currentTarget.value.length)} />
          <label htmlFor="message">Tell us about the project <span className="text-ice">*</span></label>
          <span className="scan" aria-hidden="true" />
        </div>
        <div className="mt-2 flex justify-between gap-4">
          {Err("message") ?? <span />}
          <span className={`hud num ${count >= 20 ? "text-fg-3" : "text-fg-3/70"}`} aria-hidden="true">{String(count).padStart(4, "0")} / 2000</span>
        </div>
      </div>

      <fieldset>
        <legend className="hud mb-4 text-fg-3">Budget</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b, i) => <label key={b} className="chip"><input type="radio" name="budget" value={b} defaultChecked={i === 0} /><span>{b}</span></label>)}
        </div>
      </fieldset>

      <fieldset>
        <legend className="hud mb-4 text-fg-3">Timeline</legend>
        <div className="flex flex-wrap gap-2">
          {timelines.map((b, i) => <label key={b} className="chip"><input type="radio" name="timeline" value={b} defaultChecked={i === 0} /><span>{b}</span></label>)}
        </div>
      </fieldset>

      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8">
        <p className="hud max-w-[34ch] text-fg-3">We only use your details to reply. See our <a className="lnk text-fg-2" href="/privacy/">privacy policy</a>.</p>
        <button type="submit" disabled={status === "loading"} className="hb hb-ice">
          {status === "loading" ? <>Transmitting <span className="blink">▮</span></> : <>Send enquiry <span className="arr">→</span></>}
        </button>
      </div>
      <div aria-live="assertive">
        {status === "error" && <p role="alert" className="hud border border-[var(--err)] p-4 text-[var(--err)]">{msg}</p>}
      </div>
      {demo && <p className="hud text-fg-3">Demo mode: set NEXT_PUBLIC_FORM_ENDPOINT to deliver enquiries.</p>}
    </form>
  );
}
