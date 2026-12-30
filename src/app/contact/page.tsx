import type { Metadata } from "next";
import { MessageSquare, Clock3, PhoneOff } from "lucide-react";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Contact & Support" };

export default function ContactPage() {
  return <LegalPage eyebrow="Support / contact" title="Contact & Support Boundaries">
    <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-lg border border-line bg-surface p-4"><MessageSquare size={17} className="text-amber" /><p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-zinc-500">Support request</p><p className="mt-2 text-sm text-ink">Purchase, download, or installation questions</p></div><div className="rounded-lg border border-line bg-surface p-4"><Clock3 size={17} className="text-amber" /><p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-zinc-500">Response window</p><p className="mt-2 text-sm text-ink">24–48 hours</p></div></div>
    <LegalSection title="Support requests"><p>For purchase, download, or installation questions, use the support channel provided with your purchase. Include your order ID and a concise description.</p></LegalSection>
    <LegalSection title="What support can help with"><p>Support can help diagnose installation-script startup failures using reproducible logs and guide you to the included setup walkthrough. Messages are handled asynchronously, normally within 24–48 hours.</p><p>Do not send API keys, Gmail App Passwords, SMTP passwords, resumes, recipient lists, or outreach drafts containing private information.</p></LegalSection>
    <LegalSection title="Explicit support boundaries"><p className="flex gap-3"><PhoneOff size={17} className="mt-1 shrink-0 text-amber" /><span>The purchase does not include 1-on-1 debugging calls, custom coding, live screen sharing, guaranteed third-party API support, or responsibility for provider account restrictions.</span></p><p>Third-party signup, phone verification, quota, deliverability, and platform-policy issues are outside the product provider's control. See the <a href="/refund-policy" className="text-amber hover:text-yellow-300">refund policy</a> for the limited installation-failure refund boundary.</p></LegalSection>
  </LegalPage>;
}
