import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms", description: "Terms of use for the NEXORA website." };

export default function Terms() {
  return (
    <Legal title="Terms" updated="[date]">
      <div><h2>Using this site</h2><p>This website is provided by {site.legalName} for general information about our services. By using it you agree to these terms.</p></div>
      <div><h2>No offer or contract</h2><p>Nothing on this site is a binding offer. Work is only agreed through a written proposal or contract signed by both parties.</p></div>
      <div><h2>Lab content</h2><p>Items in The Lab are experiments, prototypes or concepts, each labelled with its status. They are shown for information, are not products or client work, and come with no warranty.</p></div>
      <div><h2>Intellectual property</h2><p>The design, text and code of this site belong to us or our licensors. Please do not copy them without permission.</p></div>
      <div><h2>Liability</h2><p>We take care to keep this site accurate but provide it “as is”. To the extent permitted by law we are not liable for losses arising from its use.</p></div>
      <div><h2>Governing law</h2><p>[Jurisdiction — to be confirmed].</p></div>
      <div><h2>Contact</h2><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
    </Legal>
  );
}
