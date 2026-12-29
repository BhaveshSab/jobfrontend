"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const badPills = ["hallucinated metric", "filler stem", "missing repo URL", "name mismatch"];
const goodPills = ["source-backed claims", "verified project links", "human review required"];

export function EmailLinter() {
  const [good, setGood] = useState(true);
  const pills = good ? goodPills : badPills;
  return (
    <div className="grid min-w-0 grid-cols-1 overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="min-w-0 border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">Anti-slop linter</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">Bad AI Email vs.<br />Linted Output</h3>
        <p className="mt-4 text-sm leading-6 text-muted">Toggle the draft. The linter checks claims against your proof bank before anything leaves your laptop.</p>
        <div className="mt-6 inline-flex max-w-full flex-wrap rounded-md border border-line bg-obsidian p-1" role="group" aria-label="Email draft version">
          <button type="button" onClick={() => setGood(true)} className={`rounded px-3 py-2 text-xs transition-colors ${good ? "bg-amber text-obsidian" : "text-muted hover:text-ink"}`} aria-pressed={good}>Linted JobAuto Draft</button>
          <button type="button" onClick={() => setGood(false)} className={`rounded px-3 py-2 text-xs transition-colors ${!good ? "bg-zinc-800 text-ink" : "text-muted hover:text-ink"}`} aria-pressed={!good}>Generic AI Draft</button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{pills.map((pill) => <Badge key={pill} className={good ? "border-emerald/30 text-emerald" : "border-red-500/30 text-red-300"}>{good ? <Check size={11} /> : <X size={11} />}{pill}</Badge>)}</div>
      </div>
      <div className="min-w-0 bg-obsidian p-6 sm:p-8">
        {good && (
          <div className="mb-4 min-w-0 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[10px] leading-5 text-zinc-400">
            Fetched source: <span className="break-all">relayops.example/changelog#nov-18</span> · Matched 1 technical detail
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4"><span className="font-mono text-[10px] text-zinc-500">gmail_draft.txt</span><Badge className={good ? "border-emerald/30 text-emerald" : "border-red-500/30 text-red-300"}>{good ? "lint: pass" : "lint: 4 issues"}</Badge></div>
        {good ? (
          <div className="min-w-0 pt-6 text-sm leading-7 text-zinc-300">
            <dl className="min-w-0 space-y-2 border-b border-line pb-5 font-mono text-[11px]">
              <div className="flex min-w-0 flex-wrap gap-x-2"><dt className="shrink-0 text-zinc-500">To:</dt><dd className="min-w-0 break-all text-zinc-300">maya@relayops.example</dd></div>
              <div className="flex min-w-0 flex-wrap gap-x-2"><dt className="shrink-0 text-zinc-500">Subject:</dt><dd className="min-w-0 break-words text-zinc-300">RelayOps pause/resume snapshots + AI intern</dd></div>
              <div className="flex min-w-0 flex-wrap gap-x-2"><dt className="shrink-0 text-zinc-500">Attachment:</dt><dd className="min-w-0 break-words text-zinc-300">resume.pdf</dd></div>
            </dl>
            <Badge className="mt-4 max-w-full whitespace-normal border-emerald/30 text-emerald">Saved in Gmail Drafts — Not Auto-Sent</Badge>
            <div className="mt-6">
              <p className="text-ink">Hi Maya,</p>
              <p className="mt-4">Your Nov 18 changelog entry on paused runs firing queued actions off an old page snapshot stood out — most teams paper over that with retries instead of checking state before resume. I&apos;m a 3rd-year CS student looking for a remote AI internship.</p>
              <ul className="mt-4 space-y-4">
                <li><span className="text-ink">SafeAction</span> (<span className="break-all">https://github.com/yourhandle/safeaction</span>): TypeScript browser agent with intent fencing and hash-validated UI snapshots that blocked 4 queued clicks mid-stream and left 0 stray clicks.</li>
                <li><span className="text-ink">GroundCheck</span> (<span className="break-all">https://github.com/yourhandle/groundcheck</span>): FastAPI + pgvector document QA service where a refusal gate and verbatim citations kept false non-refusals at 0 across 18 prompt-injection cases (140 rows) in a 60-case synthetic eval harness.</li>
              </ul>
              <p className="mt-4">I&apos;d be glad to help build regression evals for paused-run state or prompt-injection edge cases at RelayOps. If someone else owns that area, pointing me there works too. My resume is attached.</p>
              <p className="mt-4">Portfolio: <span className="break-all">https://yourportfolio.example</span></p>
              <p className="mt-4">Thanks,<br />Alex Verma</p>
            </div>
          </div>
        ) : (
          <div className="pt-6 text-sm leading-7 text-zinc-400">
            <p className="text-ink">Hi there,</p>
            <p className="mt-4">I am excited to reach out! My AI solution can <span className="text-red-300 underline decoration-red-400/40 underline-offset-4">3x your productivity</span> and revolutionize your entire workflow.</p>
            <p className="mt-4">Just hop on a quick call and let me show you the magic. Looking forward to hearing from you!</p>
            <p className="mt-4">Regards,<br />Your Name</p>
          </div>
        )}
        <p className="mt-8 border-t border-line pt-4 font-mono text-[10px] text-zinc-600">fictional sample · not a real recipient · links inert</p>
      </div>
    </div>
  );
}
