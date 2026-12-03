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
  if (v.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address, e.g. name@company.com.";
  if (v.country.trim().length < 2) e.country = "Which country are you in?";
  if (!v.service) e.service = "Choose the service you need.";
  if (v.message.trim().length < 20) e.message = "A couple of sentences please (at least 20 characters).";
  return e;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [msg, setMsg] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const demo = !site.formEndpoint;

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.currentTarget).entries()) as Values;
    if (data.website) return; // honeypot
    const errs = validate(data);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) { form.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus(); return; }

    setStatus("loading");
    try {
      if (demo) {
        await new Promise((r) => setTimeout(r, 1000));
      } else {
        const res = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      }
      setStatus("success");
      form.current?.reset();
    } catch {
      setMsg(`Something went wrong sending that. Please try again, or email us at ${site.email}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl bg-ember p-8 text-ink md:p-12">
        <p className="mono">{demo ? "Demo mode · nothing was sent" : "Message sent"}</p>
        <h3 className="display h-lg mt-4">Thank you.</h3>
        <p className="lead mt-4 max-w-md">
          {demo ? "The form works, but no delivery endpoint is configured yet, so this enquiry was not delivered anywhere." : "We have your enquiry and will reply by email."}
        </p>
        <button onClick={() => setStatus("idle")} className="btn mt-8">Send another</button>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const props = (k: string) => ({ name: k, id: k, "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-e` : undefined } as const);
  const Err = ({ k }: { k: string }) => (err(k) ? <p id={`${k}-e`} className="mt-1 text-sm font-semibold text-[#ff8a6b]">{err(k)}</p> : null);
  const Label = ({ k, children, req }: { k: string; children: React.ReactNode; req?: boolean }) => (
    <label htmlFor={k} className="mono mt-8 block text-paper/70">{children}{req && <span className="text-ember"> *</span>}</label>
  );

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-busy={status === "loading"}>
      <div className="grid gap-x-8 md:grid-cols-2">
        <div><Label k="name" req>Name</Label><input {...props("name")} autoComplete="name" className="field" /><Err k="name" /></div>
        <div><Label k="email" req>Email</Label><input {...props("email")} type="email" autoComplete="email" className="field" /><Err k="email" /></div>
        <div><Label k="company">Company</Label><input {...props("company")} autoComplete="organization" className="field" /></div>
        <div><Label k="country" req>Country</Label><input {...props("country")} autoComplete="country-name" className="field" /><Err k="country" /></div>
        <div className="md:col-span-2">
          <Label k="service" req>Service required</Label>
          <select {...props("service")} defaultValue="" className="field">
            <option value="" disabled>Select a service…</option>
            {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <Err k="service" />
        </div>
        <div className="md:col-span-2">
          <Label k="message" req>Tell us about the project</Label>
          <textarea {...props("message")} rows={4} className="field resize-y" />
          <Err k="message" />
        </div>
        <div><Label k="budget">Budget</Label><select {...props("budget")} defaultValue={budgets[0]} className="field">{budgets.map((b) => <option key={b}>{b}</option>)}</select></div>
        <div><Label k="timeline">Timeline</Label><select {...props("timeline")} defaultValue={timelines[0]} className="field">{timelines.map((b) => <option key={b}>{b}</option>)}</select></div>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "loading"} className="btn btn-ember text-lg disabled:opacity-60">
          {status === "loading" ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true" />Sending…</>) : "Send enquiry →"}
        </button>
        <p className="mono max-w-xs text-paper/50">We only use your details to reply. See our <a className="ul text-paper" href="/privacy/">privacy policy</a>.</p>
      </div>
      <div aria-live="assertive" className="mt-6">
        {status === "error" && <p role="alert" className="rounded-xl border border-[#ff8a6b] p-4 font-semibold text-[#ffb5a0]">{msg}</p>}
      </div>
      {demo && <p className="mono mt-4 text-paper/40">Demo mode: set NEXT_PUBLIC_FORM_ENDPOINT to deliver enquiries.</p>}
    </form>
  );
}
