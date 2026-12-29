"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Loader2, Mail, MessageSquare, Monitor, Send, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type TabId = "link" | "daily" | "form" | "referrals" | "hr";
type IntakeMode = "careers" | "linkedin";
type ReferralMode = "go" | "connection";

const tabs = [
  { id: "link", label: "Link Drop (Post / Careers)", icon: Send },
  { id: "daily", label: "Daily Cold Batch", icon: Mail },
  { id: "form", label: "Form Autofill", icon: Monitor },
  { id: "referrals", label: "LinkedIn Referrals", icon: MessageSquare },
  { id: "hr", label: "HR / Founder Pitch", icon: ShieldCheck },
] as const;

const progressLabels = [
  "Opening browser...",
  "Application fields completed",
  "Paused before Submit — review & confirm",
] as const;

function DraftRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
      <dt className="text-[11px] text-zinc-500">{label}</dt>
      <dd className="min-w-0 break-words text-right font-mono text-[10px] leading-4 text-zinc-300">{value}</dd>
    </div>
  );
}

function LinkOutput({ mode }: { mode: IntakeMode }) {
  return (
    <div className="min-w-0 rounded-md border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge className="border-emerald/30 text-emerald"><Mail size={11} />Gmail Draft Saved</Badge>
        <span className="font-mono text-[9px] text-zinc-600">mock draft</span>
      </div>
      <dl className="mt-5 space-y-3">
        <DraftRow label="To:" value="founder@acme.example" />
        <DraftRow label="Subject:" value="Backend role at Acme AI" />
        <DraftRow label="Resume PDF:" value="Attached" />
        <DraftRow label="Screening Questions:" value="Drafted" />
      </dl>
      <div className="mt-5 rounded-md border border-line bg-obsidian p-3">
        <p className="flex items-center gap-2 text-[11px] text-zinc-300"><MessageSquare size={13} className="shrink-0 text-amber" />Companion Comment/DM</p>
        <p className="mt-2 text-xs leading-5 text-muted">Ready for your review — nothing posted or sent.</p>
      </div>
      <p className="mt-4 font-mono text-[9px] leading-4 text-zinc-600">{mode === "careers" ? "careers page + role note parsed" : "LinkedIn post placeholder + role note parsed"}</p>
    </div>
  );
}

const mockStartups = [
  { name: "Acme AI", reason: "Backend internships + active blog" },
  { name: "Example Robotics", reason: "Remote role + recent hiring post" },
  { name: "Northstar Labs", reason: "Founder posts + careers page" },
] as const;

function DailyOutput() {
  return (
    <div className="min-w-0 rounded-md border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><code className="font-mono text-[11px] text-amber">/today</code><Badge className="text-[9px]">Sample startups</Badge></div>
      <div className="mt-4 overflow-hidden rounded-md border border-line">
        <table className="w-full table-fixed text-left">
          <thead className="border-b border-line bg-obsidian font-mono text-[9px] uppercase tracking-wider text-zinc-500"><tr><th className="w-2/5 px-3 py-2 font-normal">Startup</th><th className="px-3 py-2 font-normal">Why picked</th></tr></thead>
          <tbody className="divide-y divide-line">
            {mockStartups.map((startup) => <tr key={startup.name}><td className="break-words px-3 py-3 text-[10px] text-ink">{startup.name}</td><td className="break-words px-3 py-3 text-[10px] leading-4 text-muted">{startup.reason}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="mt-4 rounded-md border border-amber/25 bg-amber/5 p-3 text-xs leading-5 text-zinc-300">No emails sent yet — review in Gmail Drafts</p>
    </div>
  );
}

function FormOutput() {
  const fields = ["Name", "Email", "Links", "Resume", "Education"];
  return (
    <div className="min-w-0 rounded-md border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-[10px] text-zinc-400">visible Chrome window</span><Badge className="border-amber/30 text-amber">Stopped Before Submit</Badge></div>
      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {fields.map((field) => <div key={field} className="flex items-center gap-2 rounded border border-line bg-obsidian px-3 py-2 text-xs text-zinc-300"><Check size={13} className="shrink-0 text-emerald" />{field}</div>)}
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted"><Monitor size={14} className="text-amber" />Known fields filled · final field needs your input</div>
    </div>
  );
}

function MockAction({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="max-w-full whitespace-normal rounded border border-line bg-obsidian px-2 py-1 text-left text-[9px] leading-4 text-zinc-300 transition-colors hover:border-amber/50 hover:text-amber">{children}</button>;
}

function ReferralOutput({ onMockAction, notice, mode }: { onMockAction: (message: string) => void; notice: string; mode: ReferralMode }) {
  const connectionOnly = mode === "connection";
  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3"><span className="min-w-0 break-all font-mono text-[9px] text-zinc-400">127.0.0.1:8765/dm-review</span><Badge className="text-[9px]">{connectionOnly ? "connection mode" : "DM review mode"}</Badge></div>
      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2">
        <section className="min-w-0 border-b border-line p-3 sm:border-b-0 sm:border-r">
          <h4 className="text-xs font-semibold text-ink">{connectionOnly ? "Connection Requests" : "Ready to Message"}</h4><p className="mt-1 text-[10px] text-muted">Existing 1st-degree connections</p>
          {["Engineer A · Example Co", "Engineer B · Example Co"].map((name) => <div key={name} className="mt-3 rounded border border-line bg-obsidian p-3"><p className="break-words text-[10px] text-zinc-300">{name}</p><div className="mt-2 flex flex-wrap gap-1">{connectionOnly ? <MockAction onClick={() => onMockAction("Mock connection-request preview — nothing sent.")}>Preview Request</MockAction> : <><MockAction onClick={() => onMockAction("Mock draft ready — no message sent.")}>Draft</MockAction><MockAction onClick={() => onMockAction("Mock preview — use your local dashboard to Copy & Open LinkedIn.")}>Copy & Open LinkedIn</MockAction></>}</div></div>)}
        </section>
        <section className="min-w-0 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-xs font-semibold text-ink">Sent Requests</h4><Badge className="border-amber/30 text-amber">Example Job</Badge></div>
          <div className="mt-3 rounded border border-line bg-obsidian p-3"><p className="break-words text-[10px] text-zinc-300">Senior Engineer · Example Co</p><p className="mt-2 text-[10px] leading-4 text-muted">Senior-first · paced request preview</p><div className="mt-3 flex items-center gap-2 font-mono text-[9px] text-emerald"><Check size={11} />Queued locally</div></div>
        </section>
      </div>
      <p className="border-t border-line p-3 text-[10px] leading-4 text-muted">{connectionOnly ? "Connection-request-only mode · DM drafts disabled" : "DM drafts stay local until you choose Copy & Open LinkedIn"}</p>
      {notice && <p className="border-t border-line p-3 text-[10px] leading-4 text-amber" role="status">{notice}</p>}
    </div>
  );
}

function HrOutput() {
  const pipeline = ["Read profile + latest post", "Read company site", "Email verified", "Saved to Gmail Drafts"];
  return (
    <div className="min-w-0 rounded-md border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><Badge className="border-emerald/30 text-emerald">Research → Draft</Badge><span className="font-mono text-[9px] text-zinc-600">mock pipeline</span></div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {pipeline.map((label, index) => <Fragment key={label}><Badge className={`max-w-full whitespace-normal normal-case tracking-normal ${index === pipeline.length - 1 ? "border-emerald/30 text-emerald" : ""}`}>{label}</Badge>{index < pipeline.length - 1 && <ArrowRight size={12} className="shrink-0 text-zinc-600" />}</Fragment>)}
      </div>
      <div className="mt-5 rounded-md border border-line bg-obsidian p-3 text-xs leading-5 text-muted">Initial email awaits your review in Gmail Drafts.</div>
    </div>
  );
}

export function WorkflowPreview() {
  const [active, setActive] = useState<TabId>("link");
  const [intakeMode, setIntakeMode] = useState<IntakeMode>("careers");
  const [referralMode, setReferralMode] = useState<ReferralMode>("go");
  const [formStage, setFormStage] = useState(0);
  const [dashboardNotice, setDashboardNotice] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (active !== "form") return;
    if (reduceMotion) {
      setFormStage(2);
      return;
    }
    setFormStage(0);
    const first = window.setTimeout(() => setFormStage(1), 650);
    const second = window.setTimeout(() => setFormStage(2), 1400);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [active, reduceMotion]);

  const input = active === "link"
    ? intakeMode === "careers"
      ? "https://company.com/careers#interns focus on backend role"
      : "https://company.com/linkedin-post focus on backend role"
    : active === "daily"
      ? "/run"
      : active === "form"
        ? "/fill https://jobs.example/apply/example"
        : active === "referrals"
          ? referralMode === "go"
            ? "/refer go https://company.com/jobs/example [your-count]"
            : "/referral 10 <job-url>"
          : "/hr https://example.com/recruiter-profile";

  function selectTab(id: TabId) {
    setActive(id);
    setDashboardNotice("");
  }

  function renderOutput() {
    if (active === "link") return <LinkOutput mode={intakeMode} />;
    if (active === "daily") return <DailyOutput />;
    if (active === "form") return <FormOutput />;
    if (active === "referrals") return <ReferralOutput onMockAction={setDashboardNotice} notice={dashboardNotice} mode={referralMode} />;
    return <HrOutput />;
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid min-w-0 grid-cols-2 border-b border-line sm:grid-cols-3 lg:grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = active === tab.id;
          return <button key={tab.id} type="button" onClick={() => selectTab(tab.id)} className={`flex min-w-0 items-center gap-2 border-b border-r border-line px-3 py-3 text-left transition-colors ${selected ? "bg-amber/10 text-amber" : "bg-obsidian text-muted hover:bg-zinc-900 hover:text-ink"}`} aria-pressed={selected} title={tab.label}>
            <Icon size={15} className="shrink-0" /><span className="min-w-0 font-mono text-[9px] leading-4">{tab.label}</span>
          </button>;
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} initial={reduceMotion ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -8 }} transition={{ duration: 0.2 }} className="grid min-w-0 lg:grid-cols-[0.92fr_1.08fr]">
          <section className="min-w-0 border-b border-line bg-[#0d0d10] p-4 sm:p-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4"><div className="flex items-center gap-2"><MessageSquare size={15} className="text-amber" /><span className="font-mono text-[10px] text-zinc-300">JobAuto · Telegram</span></div><Badge className="text-[9px]">mock chat</Badge></div>
            {active === "link" && <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Link example type"><button type="button" onClick={() => setIntakeMode("careers")} className={`rounded border px-2 py-1 font-mono text-[9px] ${intakeMode === "careers" ? "border-amber/40 text-amber" : "border-line text-muted"}`} aria-pressed={intakeMode === "careers"}>Careers page</button><button type="button" onClick={() => setIntakeMode("linkedin")} className={`rounded border px-2 py-1 font-mono text-[9px] ${intakeMode === "linkedin" ? "border-amber/40 text-amber" : "border-line text-muted"}`} aria-pressed={intakeMode === "linkedin"}>LinkedIn post</button></div>}
            {active === "referrals" && <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Referral mode"><button type="button" onClick={() => setReferralMode("go")} className={`rounded border px-2 py-1 font-mono text-[9px] ${referralMode === "go" ? "border-amber/40 text-amber" : "border-line text-muted"}`} aria-pressed={referralMode === "go"}>Requests + DM drafts</button><button type="button" onClick={() => setReferralMode("connection")} className={`rounded border px-2 py-1 font-mono text-[9px] ${referralMode === "connection" ? "border-amber/40 text-amber" : "border-line text-muted"}`} aria-pressed={referralMode === "connection"}>Connection only</button></div>}
            <div className="mt-5 space-y-3">
              <div className="max-w-[94%] rounded-lg rounded-br-sm border border-line bg-[#27272a] p-3"><p className="mb-1 font-mono text-[9px] text-zinc-500">You</p><p className="break-words font-mono text-[10px] leading-5 text-zinc-200">{input}</p></div>
              {active === "link" && <div className="max-w-[94%] rounded-lg rounded-bl-sm border border-emerald/25 bg-emerald/5 p-3 text-[10px] leading-5 text-emerald">✓ Draft saved to Gmail · resume attached when requested</div>}
              {active === "daily" && <div className="max-w-[96%] rounded-lg rounded-bl-sm border border-emerald/25 bg-emerald/5 p-3 text-[10px] leading-5 text-emerald">Drafted — Acme AI · Founder · https://acme.example · ready in Gmail Drafts</div>}
              {active === "form" && <div className="space-y-2">{progressLabels.map((label, index) => <motion.div key={label} initial={reduceMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: index <= formStage ? 1 : 0.35, y: 0 }} className={`max-w-[96%] rounded-lg border p-3 text-[10px] leading-5 ${index === formStage ? "border-amber/30 bg-amber/5 text-amber" : "border-line bg-surface text-zinc-400"}`}><span className="mr-2 inline-flex">{index < formStage ? <Check size={12} className="text-emerald" /> : index === formStage ? <Loader2 size={12} className="animate-spin" /> : <span className="h-3 w-3 rounded-full border border-zinc-600" />}</span>{label}</motion.div>)}</div>}
              {active === "referrals" && <div className="max-w-[94%] rounded-lg rounded-bl-sm border border-line bg-surface p-3 text-[10px] leading-5 text-zinc-400">Preview only · local Chrome controls pacing and count limits</div>}
              {active === "hr" && <div className="max-w-[94%] rounded-lg rounded-bl-sm border border-emerald/25 bg-emerald/5 p-3 text-[10px] leading-5 text-emerald">✓ Profile + company research complete · draft saved locally</div>}
            </div>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[9px] leading-4 text-zinc-600">Placeholder data only · no real messages sent</p>
          </section>
          <section className="min-w-0 bg-obsidian p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">actual output preview</span><Badge className="text-[9px]">mock</Badge></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${active}-${intakeMode}-${referralMode}`} initial={reduceMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: 5 }} transition={{ duration: 0.18 }}>{renderOutput()}</motion.div>
            </AnimatePresence>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
