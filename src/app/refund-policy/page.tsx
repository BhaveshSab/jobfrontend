import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Cancellation & Refund Policy" };

export default function RefundPolicyPage() {
  return <LegalPage eyebrow="Legal / refunds" title="Cancellation & Refund Policy">
    <LegalSection title="Digital products are delivered immediately"><p>{siteConfig.name} is a digital source-code product. After verified payment, a download link and receipt are issued electronically. There is no physical shipment and no right to return a downloaded zip file.</p></LegalSection>
    <LegalSection title="Limited 7-day installation-failure refund"><p>Within 7 days of purchase, a refund may be considered strictly when the installation script fails to start on a supported OS (Windows or macOS with Python 3.11+) and you can provide reproducible logs showing the failure.</p><p>The creator will first attempt to resolve the issue asynchronously by email. A refund is considered only if the failure cannot be resolved. Support does not include 1-on-1 debugging calls or custom environment repairs.</p></LegalSection>
    <LegalSection title="No change-of-mind refunds after download"><p>Refunds are not offered after download for change of mind, dissatisfaction with the product, or a decision not to use the software.</p><p>Download links are single-user and expire; sharing or redistributing them violates the license and may result in revocation.</p></LegalSection>
    <LegalSection title="Third-party and deliverability exclusions"><p>No refund is offered for third-party API signup rejections, phone verification requirements, quota limits, API changes, account restrictions, email deliverability, spam filtering, LinkedIn restrictions, or a lack of interviews/offers.</p><p>You are responsible for your own API keys, provider accounts, local configuration, and outreach compliance.</p></LegalSection>
    <LegalSection title="How to request a review"><p>Email <a href={`mailto:${siteConfig.supportEmail}`} className="break-all text-amber hover:text-yellow-300">{siteConfig.supportEmail}</a> within 7 days with your order ID, supported OS/Python version, and reproducible installation logs. Remove API keys, passwords, resumes, and personal recipient data from logs.</p><p>Refund decisions are made case by case under this policy and applicable law. Any approved refund is processed through the original payment method where possible.</p></LegalSection>
  </LegalPage>;
}
