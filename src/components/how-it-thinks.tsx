import {
  ArrowRight,
  Check,
  FileSearch,
  MailCheck,
  MousePointer2,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/reveal";

const flow = ["Discover", "Score", "Research", "Verify", "Draft", "You Review"];
const codeClass = "rounded border border-line bg-obsidian px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-300";

const panels = [
  {
    number: "01",
    icon: Search,
    eyebrow: "WHO MAKES THE CUT",
    title: "Cold-Email Lead Scoring",
    summary: "Discovery is only the start. A lead needs a signal, a role fit, and a deliverable address before drafting begins.",
    points: [
      {
        title: "Signal-Bucket Scoring",
        body: <>Rank leads with symmetric <strong className="text-ink">funding recency</strong> and <strong className="text-ink">hiring recency</strong> buckets. A company showing both signals together receives a dual-signal bonus; exact weights are not hardcoded here.</>,
      },
      {
        title: "Role & Profile Fit",
        body: <>Score ATS, remote-board, and pasted listings against the buyer&apos;s <code className={codeClass}>profile.yml</code> skills, target roles, and eligibility preferences. Per-run caps such as <code className={codeClass}>MAX_LLM_JOBS_PER_RUN</code> keep LLM work bounded.</>,
      },
      {
        title: "Deliverability Gate Before Drafting",
        body: <>Run MX fail-fast prechecks and a multi-provider email-verifier waterfall. Invalid or risky addresses are skipped before they reach Gmail.</>,
      },
    ],
  },
  {
    number: "02",
    icon: Users,
    eyebrow: "WHO GETS CONNECTION REQUESTS",
    title: "LinkedIn Connection & Referral Selection",
    summary: <>Rank relevant profiles in the buyer&apos;s logged-in Chrome window through <code className={codeClass}>start-jobauto-chrome</code>: prioritize college alumni, check recent activity, and send personalized connection requests automatically—not random employees.</>,
    points: [
      {
        title: "Relevant Team & Role Filtering",
        body: <>Filter company rosters to engineers, technical leads, and hiring-team members aligned with the target role.</>,
      },
      {
        title: "Shared-Background Priority",
        body: <>Prioritize alumni from the college named in the buyer&apos;s own <code className={codeClass}>profile.yml</code>, plus relevant shared backgrounds. No college name is hardcoded into this storefront.</>,
      },
      {
        title: "Recent Activity & Post Signals",
        body: <>Use recent public posts and activity cues to prioritize active profiles, skip inactive accounts, and personalize automatic connection requests. Referral DM drafts remain queued in <code className={codeClass}>/dm-review</code>.</>,
      },
      {
        title: "Automatic Requests + Human DM Review",
        body: <>Send personalized connection requests automatically through the buyer&apos;s logged-in local Chrome after alumni-first ranking and recent activity checks. Keep referral DM drafts with Role, Job ID, fit blurb, and resume link in local <code className={codeClass}>127.0.0.1:8765/dm-review</code> for <strong className="text-ink">Copy &amp; Open</strong> review; referral DMs are not sent automatically.</>,
      },
    ],
  },
  {
    number: "03",
    icon: FileSearch,
    eyebrow: "BEFORE EVERY EMAIL",
    title: "Pre-Draft Company Research & Personalization",
    summary: "The opener is grounded in an accessible public signal or an honest role-fit fallback—not a generic mail-merge greeting.",
    points: [
      {
        title: "Public Technical Artifact Reading",
        body: <>Check public posts, accessible engineering blogs, product changelogs, public GitHub repositories/code, live product pages, and job descriptions. Private repos and paywalled articles are skipped; generic marketing fluff and boilerplate are filtered out.</>,
      },
      {
        title: "3-Tier Opener Selection",
        body: <>Anchor the opening line to the strongest verified public signal: product/changelog/repo specifics first, JD or hiring context second, and an honest role-fit fallback last.</>,
      },
      {
        title: "Proof Bank Grounding + Anti-Slop Linting",
        body: <>Use only verified metrics, tech stack, and links from the buyer&apos;s <code className={codeClass}>profile.yml</code> <code className={codeClass}>project_proof_bank</code>. An anti-slop and attachment linter blocks fabricated claims, AI buzzwords, and bad PDFs before the initial email is written to Gmail Drafts with <code className={codeClass}>draft_only=True</code>.</>,
      },
    ],
  },
] as const;

export function HowItThinks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="border-b border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-3xl">
          <SectionLabel>04 / under the hood</SectionLabel>
          <h2 id="how-it-works-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">How It Thinks <span className="text-muted">Under the Hood.</span></h2>
          <p className="mt-4 text-sm leading-6 text-muted sm:text-base">Not a blind mail-merge. Here&apos;s how JobAuto decides—and where you stay in control.</p>
        </div>

        <ol className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-obsidian p-3" aria-label="JobAuto decision flow">
          {flow.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className={`inline-flex rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] ${index === flow.length - 1 ? "border-amber/40 text-amber" : "border-line text-zinc-400"}`}>{step}</span>
              {index < flow.length - 1 && <ArrowRight size={12} aria-hidden="true" className="shrink-0 text-zinc-600" />}
            </li>
          ))}
        </ol>

        <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {panels.map((panel) => {
            const Icon = panel.icon;
            return (
              <Card key={panel.title} className="flex h-full min-w-0 flex-col p-5 transition-colors hover:border-zinc-600 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-obsidian text-amber"><Icon size={18} /></div>
                  <span className="font-mono text-[10px] text-zinc-600">{panel.number}</span>
                </div>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-amber">{panel.eyebrow}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-ink">{panel.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{panel.summary}</p>
                <div className="mt-6 space-y-5 border-t border-line pt-5">
                  {panel.points.map((point) => (
                    <div key={point.title}>
                      <h4 className="flex items-start gap-2 text-sm font-medium text-ink"><Check size={13} className="mt-1 shrink-0 text-emerald" />{point.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-muted">{point.body}</p>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 rounded-xl border border-line bg-obsidian p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-emerald" />
            <p className="text-sm leading-6 text-muted">JobAuto reads public posts, blogs, changelogs, and public GitHub repos/code before drafting. Private repos and paywalled articles are skipped, and initial emails stay in Gmail Drafts until you send them.</p>
          </div>
          <div className="flex items-start gap-3 border-t border-line pt-4">
            <MousePointer2 size={16} className="mt-0.5 shrink-0 text-amber" />
            <p className="text-xs leading-5 text-zinc-500">Initial emails use Gmail Drafts, <code className={codeClass}>/fill</code> stops before Submit, connection requests send automatically via local Chrome, and <code className={codeClass}>/dm-review</code> holds referral DM drafts for Copy &amp; Open review.</p>
          </div>
          <p className="font-mono text-[10px] leading-5 text-zinc-600">Exact signal weights and eligibility criteria are configuration details; verify them against the buyer&apos;s local jobautomation code.</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge className="border-emerald/30 text-emerald"><MailCheck size={11} />Gmail Drafts only</Badge>
          <Badge className="max-w-full whitespace-normal normal-case tracking-normal">Public sources only</Badge>
          <Badge className="max-w-full whitespace-normal normal-case tracking-normal">You review emails + DMs</Badge>
        </div>
      </div>
    </section>
  );
}
