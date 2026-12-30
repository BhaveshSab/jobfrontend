import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  CircleCheck,
  FileCheck2,
  KeyRound,
  Laptop,
  LockKeyhole,
  MailCheck,
  MousePointer2,
  Play,
  Search,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CheckoutButton } from "@/components/checkout-button";
import { CommandCheatsheet } from "@/components/command-cheatsheet";
import { DemoVideo } from "@/components/demo-video";
import { EmailLinter } from "@/components/email-linter";
import { Faq } from "@/components/faq";
import { FeatureBento } from "@/components/feature-bento";
import { FreeToolsComparison } from "@/components/free-tools-comparison";
import { FollowupTimeline } from "@/components/followup-timeline";
import { HowItThinks } from "@/components/how-it-thinks";
import { LivePricingPill } from "@/components/live-pricing";
import { PipelineConsole } from "@/components/pipeline-console";
import { PricingCard } from "@/components/pricing-card";
import { Reveal, SectionLabel } from "@/components/reveal";
import { WorkflowPreview } from "@/components/workflow-preview";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const trustItems = [
  "Drafts first · Initial emails never auto-sent",
  "Local Chrome · automatic connection requests",
  "One-time payment",
  "BYOK (keys stay local)",
  "Windows & Mac",
];

const comparisonRows = [
  { label: "Monthly cost", job: `${siteConfig.earlyBirdPrice} once`, cloud: "Subscription / usage-based", manual: "Your time" },
  { label: "Code & API key ownership", job: "You own both", cloud: "Provider-controlled", manual: "Spreadsheet only" },
  { label: "Initial emails", job: "Gmail Drafts · you press Send", cloud: "Often auto-send", manual: "You write & send" },
  { label: "Job Form Autofill", job: "Visible browser, stops before Submit", cloud: "Hosted / provider-dependent", manual: "Manual entry" },
  { label: "LinkedIn Referrals", job: "Alumni-first + activity checks + auto-connect + DM review", cloud: "Cloud / provider-dependent", manual: "Manual networking" },
  { label: "Follow-Ups", job: "Auto Day 4 & 10 with reply/bounce/OOO check", cloud: "Varies by provider", manual: "You remember to follow up" },
  { label: "Email verification", job: "MX + free waterfall", cloud: "Usually bundled", manual: "Manual checking" },
  { label: "AI-slop prevention", job: "Proof bank + linter", cloud: "Variable", manual: "You catch it" },
  { label: "LinkedIn referrals", job: "Local Chrome · auto-connect + /dm-review DM drafts", cloud: "Cloud automation", manual: "You send requests" },
  { label: "Setup effort", job: "Telegram + local Chrome quickstart", cloud: "Hosted onboarding", manual: "Ongoing research" },
];

const capabilities = [
  {
    icon: Search,
    title: "Keyless Job Discovery",
    description: "Direct public ATS feeds and remote/startup boards, collected locally without a discovery API key.",
    tags: ["Greenhouse", "Lever", "Ashby", "Himalayas", "Remotive", "Jobicy", "Arbeitnow", "RemoteOK", "The Muse", "HN Algolia"],
  },
  {
    icon: MailCheck,
    title: "Multi-Provider Verification Waterfall",
    description: "DNS MX pre-check first, then free daily-reset providers. Pattern guessing short-circuits catch-all domains.",
    tags: ["MyEmailVerifier", "QuickEmailVerification", "Reoon"],
  },
  {
    icon: ShieldCheck,
    title: "Fault-Tolerant Circuit Breakers",
    description: "Persistent provider status disables clean auth failures, cools down 429s, and retries transient 504s with backoff.",
    tags: ["SQLite provider_status", "401 / 402 / 403", "429 / 504 backoff"],
  },
  {
    icon: FileCheck2,
    title: "Anti-Slop Email Linter",
    description: "A proof bank and strict checks catch fabricated metrics, wrong names or roles, repeated stems, broken attachments, and missing repo URLs.",
    tags: ["fabricated metrics", "broken tiny PDFs", "missing repo URLs"],
  },
  {
    icon: MousePointer2,
    title: "Local Auto-Connect + DM Review",
    description: "JobAuto prioritizes college alumni, checks recent activity/posts, and sends personalized connection requests automatically through your logged-in local Chrome. Referral DM drafts stay queued in /dm-review for review.",
    tags: ["college alumni first", "recent activity checks", "auto-connect", "/dm-review DM drafts"],
  },
  {
    icon: KeyRound,
    title: "Local Quickstart",
    description: "Connect your Telegram bot and bring your own LLM/email keys. setup.bat, setup.sh, and the Chrome launcher keep everything on your laptop.",
    tags: ["setup.bat", "setup.sh", "start-jobauto-chrome.bat"],
  },
];

const productStructuredData = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: siteConfig.name,
  description: "Local job discovery with automatic connection requests and reviewed email and referral DM drafts.",
  offers: {
    "@type": "Offer",
    price: siteConfig.earlyBirdPrice.replace("₹", ""),
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
};
const productJsonLd = JSON.stringify(productStructuredData).replace(/</g, "\\u003c");

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd }} />
      <section className="relative border-b border-line">
        <div className="grid-fade grid-background pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid min-w-0 grid-cols-1 max-w-7xl gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-10 lg:pb-24 lg:pt-24">
          <Reveal className="min-w-0">
            <LivePricingPill />
            <div className="mt-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500"><span className="h-px w-8 bg-amber" />telegram-controlled / local-first / {siteConfig.currentVersion}</div>
            <h1 className="text-balance mt-5 max-w-3xl text-[2.65rem] font-semibold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[4.25rem]">Your Entire Off-Campus Outreach Pipeline, <span className="text-muted">Controlled From Telegram.</span></h1>
            <p className="mt-6 max-w-2xl text-balance text-base leading-7 text-muted sm:text-lg sm:leading-8">Drop a LinkedIn post, careers page, or job ID into Telegram. JobAuto reads public posts, blogs, changelogs, and public GitHub repos/code before drafting proof-backed emails in Gmail Drafts, fills forms but stops before Submit, prioritizes college alumni, checks recent activity, and sends personalized connection requests automatically via your logged-in local Chrome. Referral DM drafts queue in /dm-review. <span className="text-ink">One-time {siteConfig.earlyBirdPrice}. Runs locally with your own keys.</span></p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CheckoutButton />
              <Link href="#demo" className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-line px-6 text-sm font-medium text-ink transition-colors hover:border-zinc-500 hover:bg-surface"><Play size={15} className="text-amber" />Explore the Demo</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-line pt-5">{trustItems.map((item) => <span key={item} className="inline-flex max-w-full items-start gap-1.5 font-mono text-[10px] leading-4 text-zinc-400"><CircleCheck size={12} className="mt-0.5 shrink-0 text-emerald" />{item}</span>)}</div>
          </Reveal>
          <Reveal delay={0.12} className="min-w-0 lg:pl-4"><PipelineConsole /></Reveal>
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><SectionLabel>01 / see the bot in action</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">See the Bot in Action.</h2></div><p className="max-w-md text-sm leading-6 text-muted">Drop a link or command into Telegram, then inspect the actual draft, form, or auto-connect run summary it produces.</p></div></Reveal>
        <Reveal delay={0.08} className="mt-10"><DemoVideo /></Reveal>
        <Reveal delay={0.12} className="mt-12">
          <div id="workflow" className="scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-center gap-3"><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">5-tab interactive simulator</span><span className="h-px min-w-8 flex-1 bg-line" /><span className="font-mono text-[10px] text-zinc-600">Telegram → output</span></div>
            <WorkflowPreview />
          </div>
        </Reveal>
      </section>

      <section id="features" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal><div className="max-w-3xl"><SectionLabel>02 / one telegram chat</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">What You Can Do From One Telegram Chat</h2><p className="mt-4 text-sm leading-6 text-muted sm:text-base">From a pasted link to a reviewed draft, visible-browser form, auto-connect run, referral DM review, or reply-safe follow-up—without leaving the conversation.</p></div></Reveal>
          <div className="mt-10"><FeatureBento /></div>
          <CommandCheatsheet />
          <div className="mt-12">
            <Reveal><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><SectionLabel>reply-safe follow-ups</SectionLabel><h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">A safety check before every bump.</h3></div><div className="flex flex-wrap gap-2"><code className="rounded border border-line bg-obsidian px-2 py-1 font-mono text-[10px] text-zinc-400">FOLLOWUP_DAY_1=4</code><code className="rounded border border-line bg-obsidian px-2 py-1 font-mono text-[10px] text-zinc-400">FOLLOWUP_DAY_2=10</code></div></div></Reveal>
            <div className="mb-5 grid min-w-0 gap-3 rounded-xl border border-line bg-obsidian p-5 sm:grid-cols-2">
              <p className="text-sm leading-6 text-muted"><strong className="text-ink">Initial emails:</strong> <span className="text-emerald">Never auto-sent</span> — always saved to Gmail Drafts (with resume attached when requested) for your nightly review.</p>
              <p className="text-sm leading-6 text-muted"><strong className="text-ink">Follow-ups:</strong> Automated Day 4 & Day 10 in-thread follow-ups (configurable via <code className="font-mono text-[11px] text-amber">FOLLOWUP_DAY_1</code> / <code className="font-mono text-[11px] text-amber">FOLLOWUP_DAY_2</code>), 30–50 words each, sent only after verifying there is no reply, bounce, or out-of-office message.</p>
            </div>
            <FollowupTimeline />
          </div>
        </div>
      </section>

      <section id="comparison" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal><div className="max-w-2xl"><SectionLabel>03 / comparison</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Own the workflow. Not the subscription.</h2><p className="mt-4 text-sm leading-6 text-muted sm:text-base">Compare the actual outreach motions: drafts, visible-browser autofill, local auto-connect, referral DM review, and guarded follow-ups.</p></div></Reveal>
          <Reveal delay={0.08} className="mt-10">
            <div className="max-w-full overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[900px] border-collapse text-left text-sm" aria-label="JobAuto capability comparison">
                <thead><tr className="border-b border-line bg-obsidian"><th className="w-[25%] px-5 py-5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">Compare</th><th className="w-[25%] border-l border-line px-5 py-5"><span className="font-mono text-xs text-amber">JobAuto</span><span className="mt-1 block text-xs font-normal text-muted">{siteConfig.earlyBirdPrice} once</span></th><th className="w-[25%] border-l border-line px-5 py-5"><span className="text-xs text-ink">Cloud Auto-Blasters</span><span className="mt-1 block text-xs font-normal text-muted">Subscription / usage-based</span></th><th className="w-[25%] border-l border-line px-5 py-5"><span className="text-xs text-ink">Manual Spreadsheet Hunting</span><span className="mt-1 block text-xs font-normal text-muted">your time</span></th></tr></thead>
                <tbody className="divide-y divide-line">{comparisonRows.map((row) => <tr key={row.label} className="bg-surface/30"><th className="px-5 py-4 text-xs font-normal text-muted">{row.label}</th><td className="border-l border-line bg-amber/[0.035] px-5 py-4 text-xs leading-5 text-ink">{row.job}</td><td className="border-l border-line px-5 py-4 text-xs leading-5 text-zinc-400">{row.cloud}</td><td className="border-l border-line px-5 py-4 text-xs leading-5 text-zinc-400">{row.manual}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4 font-mono text-[10px] leading-5 text-zinc-600">Compare workflow ownership, local control, drafts, referrals, and follow-ups side by side.</p>
          </Reveal>
        </div>
      </section>

      <HowItThinks />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal><div className="mb-10 max-w-2xl"><SectionLabel>05 / quality control</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Proof-backed drafts, with guardrails.</h2><p className="mt-4 text-sm leading-6 text-muted sm:text-base">The linter checks claims against your proof bank before an initial email is saved to Gmail Drafts for your nightly review.</p></div></Reveal>
        <Reveal delay={0.08}><EmailLinter /></Reveal>
      </section>

      <section id="capabilities" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><SectionLabel>06 / capabilities</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Concrete capabilities. Stronger workflows.</h2></div><p className="max-w-md text-sm leading-6 text-muted">Telegram intake, local Chrome auto-connect, Gmail draft review, and referral DM review—all controlled from one place.</p></div></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{capabilities.map((capability, index) => { const Icon = capability.icon; return <Reveal key={capability.title} delay={index * 0.05}><Card className="h-full p-6 transition-colors hover:border-zinc-600"><div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-obsidian text-amber"><Icon size={18} /></div><span className="font-mono text-[10px] text-zinc-600">0{index + 1}</span></div><h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{capability.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{capability.description}</p><div className="mt-5 flex flex-wrap gap-2">{capability.tags.map((tag) => <Badge key={tag} className="max-w-full whitespace-normal normal-case tracking-normal">{tag}</Badge>)}</div></Card></Reveal>; })}</div>
          <Reveal className="mt-6"><div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3"><div className="bg-obsidian p-6"><Terminal size={18} className="text-amber" /><p className="mt-4 font-mono text-xs text-ink">LOCAL SQLITE</p><p className="mt-2 text-sm leading-6 text-muted">Provider status persists on your laptop, keeping local runs resilient.</p></div><div className="bg-obsidian p-6"><LockKeyhole size={18} className="text-amber" /><p className="mt-4 font-mono text-xs text-ink">KEYS STAY LOCAL</p><p className="mt-2 text-sm leading-6 text-muted">Your LLM, email, Telegram, and SMTP credentials stay in your own local process.</p></div><div className="bg-obsidian p-6"><MousePointer2 size={18} className="text-amber" /><p className="mt-4 font-mono text-xs text-ink">HUMAN IN THE LOOP</p><p className="mt-2 text-sm leading-6 text-muted">Initial emails use Gmail Drafts, /fill stops before Submit, and referral DM drafts wait in /dm-review. Connection requests run automatically in your local Chrome.</p></div></div></Reveal>
        </div>
      </section>

      <section id="setup" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal><SectionLabel>07 / quickstart</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">One chat. Your laptop.<br /><span className="text-muted">Your Chrome.</span></h2><p className="mt-5 max-w-md text-sm leading-7 text-muted">Connect Telegram, add your own keys, and use the included local Chrome launcher for visible-browser autofill, alumni-first automatic connection requests, and referral DM review. Initial emails still save to Gmail Drafts, and /fill stops before Submit.</p><div className="mt-7 flex items-center gap-3 text-sm text-zinc-300"><Laptop size={17} className="text-amber" />Windows & Mac supported</div><div className="mt-3 flex items-center gap-3 text-sm text-zinc-300"><KeyRound size={17} className="text-amber" />Bring your own keys and Telegram bot</div><Link href="/shipping-delivery" className="mt-7 inline-flex items-center gap-2 font-mono text-xs text-amber hover:text-yellow-300">Explore setup & delivery <ArrowRight size={13} /></Link></Reveal>
          <Reveal delay={0.1}><Card className="overflow-hidden bg-obsidian"><div className="flex items-center justify-between border-b border-line px-5 py-3"><span className="font-mono text-[10px] text-zinc-500">local quickstart</span><Badge className="text-[9px]">10 min walkthrough</Badge></div><div className="space-y-5 p-5 font-mono text-[11px] leading-6 sm:p-7"><div className="flex gap-3"><span className="text-amber">01</span><div><p className="text-ink">Unzip & run setup</p><p className="mt-1 break-words text-zinc-500">Windows: setup.bat + start-jobauto-chrome.bat · Mac/Linux: setup.sh</p></div></div><div className="flex gap-3"><span className="text-amber">02</span><div><p className="text-ink">Connect your local accounts</p><p className="mt-1 break-words text-zinc-500">Telegram bot + your own LLM, email verification, and Gmail/SMTP keys</p></div></div><div className="flex gap-3"><span className="text-amber">03</span><div><p className="text-ink">Preview before you send</p><p className="mt-1 break-words text-zinc-500">Run /fill and review referral DM drafts; /fill stops before Submit</p></div></div><div className="rounded-md border border-line bg-surface p-4"><p className="text-zinc-500">JobAuto ready</p><p className="mt-1 text-emerald">✓ Telegram connected · ✓ Gmail Drafts ready · ✓ Auto-connect ready</p></div></div></Card></Reveal>
        </div>
      </section>

      <FreeToolsComparison />

      <section id="pricing" className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal><div><SectionLabel>08 / pricing</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">One payment.<br /><span className="text-muted">No monthly rent.</span></h2><p className="mt-5 max-w-md text-sm leading-7 text-muted">Early Bird is capped at {siteConfig.earlyBirdCap} paid orders. After that, the one-time standard price is {siteConfig.standardPrice}. The live count is read server-side.</p><div className="mt-8 rounded-xl border border-line bg-obsidian p-5"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">Built for your workflow</p><ul className="mt-5 space-y-4 text-sm leading-6 text-muted"><li className="flex gap-3"><CircleCheck size={15} className="mt-1 shrink-0 text-emerald" />BYOK flexibility: connect your own API keys and Telegram bot.</li><li className="flex gap-3"><CircleCheck size={15} className="mt-1 shrink-0 text-emerald" />Local Chrome workflow: form autofill stops before Submit; alumni-first connection requests send automatically.</li><li className="flex gap-3"><CircleCheck size={15} className="mt-1 shrink-0 text-emerald" />Telegram control: link drops, daily batches, auto-connect runs, and referral DM review.</li><li className="flex gap-3"><CircleCheck size={15} className="mt-1 shrink-0 text-emerald" />Gmail Drafts and configurable Day 4/10 follow-ups, all in one pipeline.</li></ul></div></div></Reveal>
            <Reveal delay={0.1}><PricingCard /></Reveal>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16"><Reveal><SectionLabel>09 / faq</SectionLabel><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Questions before<br />you buy?</h2><p className="mt-5 max-w-xs text-sm leading-6 text-muted">Explore Telegram workflows, local Chrome setup, BYOK keys, and reply-safe follow-ups.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm text-amber hover:text-yellow-300">Contact support <ChevronRight size={14} /></Link></Reveal><Reveal delay={0.08}><Faq /></Reveal></div>
      </section>

      <section className="border-t border-line bg-surface/40"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">telegram-controlled / local-first</p><h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Build a pipeline you can inspect.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted">Your keys, your Chrome, your Telegram workflow—built for review, control, and momentum.</p></div><CheckoutButton /></div></section>
    </main>
  );
}
