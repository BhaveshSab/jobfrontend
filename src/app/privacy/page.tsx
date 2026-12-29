import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal / privacy" title="Privacy Policy">
      <LegalSection title="1. Local-first data boundary">
        <p>{siteConfig.name} is designed to run on your laptop. The storefront does not collect your buyer API keys, Telegram tokens, Gmail credentials, SMTP passwords, resumes, job-search history, email drafts, or outreach recipients because those data stay in your local process.</p>
        <p>Do not paste secrets into support emails or website forms. The checkout form only requests the name and email needed for fulfillment.</p>
      </LegalSection>
      <LegalSection title="2. Telegram receipts and local outreach content">
        <p>Telegram receipts contain only one-line summaries, such as the company, recipient, or link involved in an action. Full email text stays local on your computer and in your own Gmail account; it is not reproduced in Telegram receipts or sent to this storefront.</p>
        <p>Links, profile text, job descriptions, and other inputs you choose to paste into the local Telegram bot are processed by your own installation. Review what you share with third-party services before using them.</p>
      </LegalSection>
      <LegalSection title="3. Information stored for fulfillment">
        <p>When you purchase, the service may store your name, purchase email, order ID, Razorpay order/payment IDs, amount, tier, release version, order status, and a pseudonymous hash of your IP address for rate limiting and abuse prevention.</p>
        <p>Download tokens and recovery OTPs are stored only as SHA-256 hashes. Raw download tokens and OTPs are not written to the database. Download counts, expiry, revocation, and lifetime limits are stored to enforce the license.</p>
      </LegalSection>
      <LegalSection title="4. Receipts and tax records">
        <p>Your email and order/payment identifiers may be used to send receipts, delivery links, recovery codes, and required GST/tax records. Payment card details are handled by Razorpay; this website does not store your full card number, UPI PIN, or banking credentials.</p>
      </LegalSection>
      <LegalSection title="5. Service providers">
        <p>Razorpay processes payments. Resend or AWS SES may process transactional email when configured. Vercel Private Blob or local private release storage may be used for release artifacts when configured. Telegram and the other local integrations process data under their own terms and privacy policies.</p>
      </LegalSection>
      <LegalSection title="6. What this website does not do">
        <p>The website does not ask for or store your buyer API keys, Telegram tokens, Gmail password, app password, resumes, or local outreach data. It does not run your local job-discovery, Telegram, Chrome, or outreach pipeline.</p>
      </LegalSection>
      <LegalSection title="7. Your choices and contact">
        <p>You can request recovery of a download link using your purchase email and a one-time code. For questions about stored order information or privacy, contact {siteConfig.creator} through the <a href="/contact" className="text-amber hover:text-yellow-300">contact page</a>.</p>
        <p>Because payments and tax records may have legal retention requirements, order records may be retained as needed for accounting, fraud prevention, and legal compliance.</p>
      </LegalSection>
    </LegalPage>
  );
}
