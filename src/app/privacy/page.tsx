import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How NEXORA handles the information you send us." };

export default function Privacy() {
  return (
    <Legal title="Privacy" updated="[date]">
      <div><h2>Who we are</h2><p>{site.legalName} (“we”) operates this website. Contact: <a href={`mailto:${site.email}`}>{site.email}</a>.</p></div>
      <div><h2>What we collect</h2><p>When you send a project enquiry we receive the details you type: name, email, company, country, the service you need, your project description, budget and timeline.</p></div>
      <div><h2>How we use it</h2><p>Only to reply to your enquiry and to assess whether we can help. We do not sell your information or use it for unrelated marketing.</p></div>
      <div><h2>Who processes it</h2><p>Enquiries are delivered through [form/email provider — to be confirmed], which processes them on our behalf. [Add hosting and analytics providers if used.]</p></div>
      <div><h2>How long we keep it</h2><p>[Retention period — to be confirmed], after which enquiries are deleted unless we are working together.</p></div>
      <div><h2>Your rights</h2><p>You can ask us to access, correct or delete the information we hold about you by emailing us. Depending on where you live, you may have additional rights under laws such as India’s Digital Personal Data Protection Act or the GDPR.</p></div>
      <div><h2>Cookies</h2><p>This site does not set tracking cookies. [Update if analytics are added.]</p></div>
    </Legal>
  );
}
