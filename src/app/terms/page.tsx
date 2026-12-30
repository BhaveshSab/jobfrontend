import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal / terms" title="Terms & Conditions">
      <LegalSection title="1. License and permitted use">
        <p>These terms govern your purchase and use of the {siteConfig.name} source code and related digital materials. The purchase grants you a personal, non-transferable, single-user license to install and use the software on your own computer.</p>
        <p>You may not redistribute, resell, sublicense, share, publish, or make the zip file, source code, download links, or private updates channel available to another person. Each user needs a separate purchase.</p>
      </LegalSection>
      <LegalSection title="2. Bring your own keys (BYOK)">
        <p>The product runs locally. You are responsible for creating and safeguarding your Telegram bot, LLM, email-verification, SMTP, and any other third-party API credentials. You are responsible for provider terms, quotas, billing, account security, and compliance with those providers.</p>
        <p>You must never share your API keys, Telegram tokens, Gmail App Password, SMTP password, resumes, or other credentials with the product provider or include them in support requests.</p>
      </LegalSection>
      <LegalSection title="3. Outreach, referrals, and legal compliance">
        <p>Initial cold emails are based on public posts, blogs, changelogs, and public GitHub repos/code and are always saved to Gmail Drafts; they are sent only when you review them and press Send yourself. Your resume is attached when requested. The /fill workflow stops before Submit, and referral DM drafts queue in /dm-review without being sent automatically; you click Copy & Open when you are ready.</p>
        <p>Optional Day 4 and Day 10 follow-ups may be sent automatically in the existing Gmail thread only after JobAuto verifies that there is no reply, bounce, or out-of-office message. You control these settings through FOLLOWUP_DAY_1 and FOLLOWUP_DAY_2 and may adjust or disable them.</p>
        <p>The referral flow uses your own logged-in local Chrome window, using start-jobauto-chrome.bat on Windows or the equivalent remote-debugging launch command on Mac/Linux. JobAuto prioritizes college alumni, checks recent public activity/posts, and sends personalized connection requests automatically through that session. In Requests + DM drafts mode, referral DM drafts are queued in /dm-review for your Copy & Open review and are not sent automatically. You control all referral counts through conservative user-set limits, and accept responsibility for compliance with LinkedIn's User Agreement, Terms of Service, applicable email laws, and all other platform rules.</p>
        <p>You are solely responsible for the content and recipients of every email, connection request, comment, and LinkedIn message. Do not send unlawful, deceptive, harassing, or unsolicited bulk messages.</p>
      </LegalSection>
      <LegalSection title="4. No guaranteed outcomes">
        <p>No interviews, responses, job offers, deliverability, or revenue outcomes are guaranteed. Third-party job boards, Telegram, email providers, LinkedIn, LLM providers, and payment processors may change their APIs, quotas, policies, or availability.</p>
        <p>The product provider is not liable for third-party API changes, provider account restrictions, phone-verification requirements, spam filtering, LinkedIn restrictions, or actions taken by a platform because of your use of the software.</p>
      </LegalSection>
      <LegalSection title="5. Digital product and support boundaries">
        <p>Access is delivered as a digital download. Setup assistance is provided asynchronously by email for installation failures only. The purchase does not include 1-on-1 debugging calls, custom development, or a guarantee that every third-party integration will work in your environment.</p>
      </LegalSection>
      <LegalSection title="6. Refunds and contact">
        <p>Refund eligibility is limited as described in the <a href="/refund-policy" className="text-amber hover:text-yellow-300">Cancellation & Refund Policy</a>. By purchasing, you acknowledge the digital-delivery and single-user license terms.</p>
        <p>These terms are provided by the product provider. Contact details are available on the <a href="/contact" className="text-amber hover:text-yellow-300">contact page</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
