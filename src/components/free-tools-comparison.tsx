"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { Card } from "@/components/ui/card";

type ToolId = "internship" | "careerOps" | "resumeMatcher" | "autoApply";
type Cell = { text: string; positive?: boolean };
type Tool = { id: ToolId; name: string; meta: string };
type ComparisonRow = { feature: string; jobAuto: Cell; values: Record<ToolId, Cell> };

const cell = (text: string, positive = false): Cell => ({ text, positive });

const tools: Tool[] = [
  { id: "internship", name: "Internship-Automation", meta: "AtulSharmx · Free" },
  { id: "careerOps", name: "career-ops", meta: "Free · AI CLI" },
  { id: "resumeMatcher", name: "Resume-Matcher", meta: "Free · Local" },
  { id: "autoApply", name: "Auto-Apply Bots", meta: "Auto_job_applier_linkedIn · job-auto-apply · NopeRi · AIHawk" },
];

const rows: ComparisonRow[] = [
  {
    feature: "Pricing/model",
    jobAuto: cell("₹399 once · BYOK"),
    values: {
      internship: cell("Free · Apollo + optional AI keys"),
      careerOps: cell("Free · your AI CLI"),
      resumeMatcher: cell("Free · BYOK / Ollama"),
      autoApply: cell("Free repos · AIHawk: 25 free, then $0.06/app"),
    },
  },
  {
    feature: "Discovery",
    jobAuto: cell("Hiring + funding signals", true),
    values: {
      internship: cell("Wellfound + YC hiring"),
      careerOps: cell("Shared company Map + scoring"),
      resumeMatcher: cell("Manual JD paste"),
      autoApply: cell("LinkedIn / Wellfound / Instahyre / Naukri"),
    },
  },
  {
    feature: "Public research",
    jobAuto: cell("✓ Built-in before drafting", true),
    values: {
      internship: cell("Website check only"),
      careerOps: cell("Company research + Map"),
      resumeMatcher: cell("—"),
      autoApply: cell("—"),
    },
  },
  {
    feature: "MX/multi-verifier waterfall",
    jobAuto: cell("✓ Built-in", true),
    values: {
      internship: cell("Apollo lookup · waterfall off"),
      careerOps: cell("—"),
      resumeMatcher: cell("—"),
      autoApply: cell("—"),
    },
  },
  {
    feature: "Gmail Drafts/Day 4/10 follow-ups",
    jobAuto: cell("✓ Drafts + follow-ups", true),
    values: {
      internship: cell("Draft → opens Gmail · 5-day reminder"),
      careerOps: cell("Email drafts + reminders"),
      resumeMatcher: cell("—"),
      autoApply: cell("—"),
    },
  },
  {
    feature: "LinkedIn referrals",
    jobAuto: cell("✓ Built-in + /dm-review", true),
    values: {
      internship: cell("—"),
      careerOps: cell("—"),
      resumeMatcher: cell("—"),
      autoApply: cell("—"),
    },
  },
  {
    feature: "Form autofill",
    jobAuto: cell("✓ Visible Chrome (/fill)", true),
    values: {
      internship: cell("—"),
      careerOps: cell("Draft answers · manual Submit"),
      resumeMatcher: cell("—"),
      autoApply: cell("Easy Apply / one-click auto-apply"),
    },
  },
  {
    feature: "Multi-resume merge/routing",
    jobAuto: cell("✓ Deterministic merge + routing", true),
    values: {
      internship: cell("Profile bio only"),
      careerOps: cell("Per-JD CV rewriting"),
      resumeMatcher: cell("Per-JD rewriting + LaTeX"),
      autoApply: cell("Single PDF / platform CV"),
    },
  },
  {
    feature: "Control surfaces",
    jobAuto: cell("✓ Full 3-surface parity", true),
    values: {
      internship: cell("Desktop app (opt. Telegram)"),
      careerOps: cell("Terminal / Coding CLI"),
      resumeMatcher: cell("Local web UI + MCP"),
      autoApply: cell("CLI / local panel / web"),
    },
  },
  {
    feature: "Secrets",
    jobAuto: cell("Readable Python · local .env"),
    values: {
      internship: cell("OS Keychain / DPAPI"),
      careerOps: cell("Local CLI config"),
      resumeMatcher: cell("Local SQLite / Docker"),
      autoApply: cell("Local config (AIHawk: cloud API)"),
    },
  },
];

const repoLinks = [
  { name: "Internship-Automation", href: "https://github.com/AtulSharmx/Internship-Automation" },
  { name: "career-ops", href: "https://github.com/career-ops-hq/career-ops" },
  { name: "Resume-Matcher", href: "https://github.com/srbhr/Resume-Matcher" },
  { name: "Auto_job_applier_linkedIn", href: "https://github.com/GodsScion/Auto_job_applier_linkedIn" },
  { name: "job-auto-apply", href: "https://github.com/zapplyjobs/job-auto-apply" },
  { name: "NopeRi", href: "https://github.com/Traverser25/NopeRi" },
  { name: "AIHawk", href: "https://github.com/feder-cr/Jobs_Applier_AI_Agent" },
];

const callouts = [
  {
    title: "Pick a free repo if…",
    body: "You only need per-JD resume rewriting (Resume-Matcher, career-ops), Naukri/Wellfound one-click apply (NopeRi, job-auto-apply), or free-plan startup email discovery with DPAPI/Keychain storage (Internship-Automation).",
  },
  {
    title: "Pick JobAuto (₹399) if…",
    body: "You want one connected local pipeline for public-source research, MX + multi-verifier checks, Gmail Drafts with reply-safe Day 4/10 follow-ups, alumni-first LinkedIn auto-connect and /dm-review drafts, deterministic multi-resume merging, and /fill controlled from Telegram.",
  },
  {
    title: "What you skip",
    body: "Stitching 3–4 separate repos, mismatched Python/Node versions, ChromeDriver scripts, or per-application fees after AIHawk's 25 free applications.",
  },
];

function CellText({ value, jobAuto = false }: { value: Cell; jobAuto?: boolean }) {
  if (value.text === "—") {
    return <span className="text-zinc-500" aria-label="Not listed in the cited README">—</span>;
  }

  const hasCheck = value.text.startsWith("✓");
  const text = hasCheck ? value.text.slice(1).trim() : value.text;
  return (
    <span className={`flex items-start gap-1.5 break-words ${jobAuto ? "text-ink" : "text-zinc-300"}`}>
      {(hasCheck || value.positive) && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden="true" />}
      <span>{text}</span>
    </span>
  );
}

function MobileComparisonCard({ title, meta, toolId }: { title: string; meta: string; toolId: ToolId | "jobAuto" }) {
  const jobAuto = toolId === "jobAuto";
  return (
    <Card className={`min-w-0 p-5 ${jobAuto ? "border-amber/40 bg-amber/[0.035]" : ""}`}>
      <div className="border-b border-line pb-3">
        <p className={`font-mono text-xs sm:text-sm ${jobAuto ? "text-amber" : "text-ink"}`}>{title}</p>
        <p className="mt-1 break-words text-[11px] leading-5 text-muted">{meta}</p>
      </div>
      <dl className="divide-y divide-line">
        {rows.map((row) => {
          const value = toolId === "jobAuto" ? row.jobAuto : row.values[toolId];
          return (
            <div key={row.feature} className="grid min-w-0 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 py-3">
              <dt className="text-xs leading-5 text-muted">{row.feature}</dt>
              <dd className="min-w-0 break-words text-xs leading-5"><CellText value={value} jobAuto={jobAuto} /></dd>
            </div>
          );
        })}
      </dl>
    </Card>
  );
}

export function FreeToolsComparison() {
  const [selectedTool, setSelectedTool] = useState<ToolId>("internship");
  const activeTool = tools.find((tool) => tool.id === selectedTool) ?? tools[0];

  return (
    <section id="free-tools-comparison" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="max-w-3xl">
            <SectionLabel>HONEST COMPARISON</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Why pay ₹399 when free GitHub repos exist?</h2>
            <p className="mt-4 text-sm leading-6 text-muted sm:text-base">Most free repos solve one piece of the job hunt really well. JobAuto connects the entire outreach, referral, and autofill loop in one local setup.</p>
            <p className="mt-3 font-mono text-[10px] leading-5 text-zinc-500">Comparison reflects public READMEs as of Dec 2026.</p>
          </div>
        </Reveal>

        <div className="mt-10">
          <div className="hidden xl:block">
            <div className="max-w-full overflow-x-auto rounded-xl border border-line focus:outline-none focus-visible:ring-2 focus-visible:ring-amber/50" tabIndex={0} aria-label="Scrollable desktop comparison table">
              <table className="w-full min-w-[1120px] table-fixed border-collapse text-left" aria-label="JobAuto versus free GitHub tools">
                <colgroup>
                  <col className="w-[18%]" />
                  <col className="w-[16.4%]" />
                  {tools.map((tool) => <col key={tool.id} className="w-[16.4%]" />)}
                </colgroup>
                <thead>
                  <tr className="border-b border-line bg-obsidian">
                    <th scope="col" className="px-4 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">Feature</th>
                    <th scope="col" className="border-l border-t-2 border-amber/50 bg-amber/[0.055] px-3 py-4">
                      <p className="font-mono text-xs text-amber">JobAuto</p>
                      <p className="mt-1 text-[10px] font-normal leading-4 text-muted">₹399 once · BYOK</p>
                    </th>
                    {tools.map((tool) => (
                      <th scope="col" key={tool.id} className="border-l border-line px-3 py-4">
                        <p className="break-words font-mono text-xs text-ink">{tool.name}</p>
                        <p className="mt-1 break-words text-[10px] font-normal leading-4 text-muted">{tool.meta}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className="px-4 py-4 text-left text-xs font-normal leading-5 text-muted">{row.feature}</th>
                      <td className="border-l border-amber/30 bg-amber/[0.035] px-3 py-4 text-xs leading-5"><CellText value={row.jobAuto} jobAuto /></td>
                      {tools.map((tool) => (
                        <td key={tool.id} className="border-l border-line px-3 py-4 text-xs leading-5"><CellText value={row.values[tool.id]} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="xl:hidden">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Compare JobAuto vs:</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a tool to compare">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  aria-pressed={selectedTool === tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`rounded-full border px-3 py-2 font-mono text-[11px] transition-colors sm:text-xs ${selectedTool === tool.id ? "border-amber/50 bg-amber/10 text-amber" : "border-line bg-obsidian text-muted hover:text-ink"}`}
                >
                  {tool.name}
                </button>
              ))}
            </div>
            <div className="mt-4 grid min-w-0 gap-4">
              <MobileComparisonCard title="JobAuto" meta="₹399 once · BYOK" toolId="jobAuto" />
              <MobileComparisonCard title={activeTool.name} meta={activeTool.meta} toolId={activeTool.id} />
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {callouts.map((callout) => (
              <Card key={callout.title} className="h-full p-5">
                <h3 className="text-sm font-medium text-ink">{callout.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{callout.body}</p>
              </Card>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs leading-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">Public READMEs</span>
            {repoLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all text-zinc-400 hover:text-amber">
                {link.name}<ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs leading-6 text-zinc-400">Features summarized from public GitHub READMEs as of Dec 2026. “—” means the cited README does not document that specific capability, not proof that a repository lacks related features. JobAuto focuses on research-backed outreach &amp; referrals; pair it with Resume-Matcher or career-ops if you also want per-JD PDF rewriting.</p>

          <div className="mt-5 grid gap-2 rounded-xl border border-line bg-obsidian p-4 text-xs leading-6 text-zinc-400">
            <p><span className="text-amber">JobAuto flow:</span> public posts, blogs, changelogs, GitHub repos &amp; founder posts → MX + multi-verifier waterfall → Gmail Drafts only → reply/bounce/OOO-aware Day 4 &amp; 10 follow-ups.</p>
            <p>Referrals: alumni-first + recent activity → auto-connect via local Chrome + DM drafts in /dm-review. /fill matches the best resume PDF and stops before Submit.</p>
            <p>Multi-resume routing uses deterministic source_resumes tracking across projects, certs, and skills. Setup: .bat/.sh, local dashboard 127.0.0.1:8765, Telegram + Terminal + Dashboard, BYOK, readable Python source.</p>
          </div>
          <p className="mt-4 text-xs leading-6 text-zinc-400">BYOK required (your own LLM, Telegram bot, Gmail App Password, and free verifier keys). Laptop must be awake during runs. No interview guarantees.</p>
          <p className="mt-2 text-xs leading-6 text-zinc-400">JobAuto does not rewrite individual PDF bullets for each JD; BYOK keys + an awake laptop are required.</p>
        </div>
      </div>
    </section>
  );
}
