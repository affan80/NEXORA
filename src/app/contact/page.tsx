import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Headline, Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your project. We read every enquiry." };

export default function Contact() {
  return (
    <section className="relative min-h-screen overflow-hidden pb-24 pt-36 md:pt-44">
      <div className="aurora opacity-70" aria-hidden="true"><i /><i /></div><div className="grid-bg" aria-hidden="true" />
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><p className="eyebrow mb-8">Contact</p></Reveal>
          <Headline as="h1" delay={0.4} className="display text-[clamp(2.16rem,5.51vw,5.0rem)]" lines={["Let’s make", "something", <span key="m" className="serif">matter.</span>]} />
          <Reveal delay={0.9} className="mt-10 max-w-md space-y-6">
            <p className="lead">Tell us what you’re trying to build. We read every enquiry, and if we’re not the right fit we’ll say so.</p>
            <p><a href={`mailto:${site.email}`} className="ul text-2xl font-bold">{site.email}</a></p>
            {site.location && <p className="mono opacity-60">{site.location}</p>}
          </Reveal>
        </div>
        <Reveal delay={0.6} className="lg:col-span-6">
          <div className="card !rounded-3xl p-6 hover:!transform-none md:p-10">
            <h2 className="display h-md">Project enquiry</h2>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
