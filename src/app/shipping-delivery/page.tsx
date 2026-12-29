import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Digital Delivery Policy" };

export default function ShippingDeliveryPage() {
  return <LegalPage eyebrow="Legal / delivery" title="Digital Delivery Policy">
    <LegalSection title="Zero physical shipping"><p>{siteConfig.name} is delivered entirely online. There is no physical product, courier, address collection, or shipping charge.</p></LegalSection>
    <LegalSection title="Instant digital access"><p>Upon verified payment, the order is marked paid and an expiring download link is sent by email with a receipt. The post-purchase page also provides a secure download button when the original link is available.</p><p>Download links expire after 48 hours and have usage limits. If you lose your link, use the <a href="/recover" className="text-amber hover:text-yellow-300">recovery page</a> with your purchase email and a one-time code.</p></LegalSection>
    <LegalSection title="Release files and integrity"><p>The downloadable zip is stored outside the public website directory. Downloads use a short-lived private storage URL or a private server stream. The post-purchase page shows the release version and SHA-256 checksum when available so you can verify the artifact.</p></LegalSection>
    <LegalSection title="Setup and support"><p>The zip includes setup.bat and setup.sh plus a 10-minute setup walkthrough. Setup failures can be reported asynchronously by email; there are no 1-on-1 debugging calls.</p><p>For delivery help, contact <a href="/contact" className="text-amber hover:text-yellow-300">support</a> with your order ID. Never send API keys or passwords.</p></LegalSection>
  </LegalPage>;
}
