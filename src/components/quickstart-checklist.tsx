"use client";

import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";

const steps = [
  { title: "Unzip & run setup", description: "Windows: setup.bat · Mac: setup.sh" },
  { title: "Add your local keys", description: "1 LLM key + MyEmailVerifier + QuickEmailVerification" },
  { title: "Configure Gmail App Password", description: "Or use your own SMTP provider; never share secrets with support." },
  { title: "Run a dry-run test", description: "jobautomation dry-run --no-send · keep the queue paused" },
];

export function QuickstartChecklist() {
  const [checked, setChecked] = useState<boolean[]>(steps.map(() => false));
  const completed = checked.filter(Boolean).length;
  return <div><div className="mb-5 flex items-center justify-between"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">quickstart checklist</p><span className="font-mono text-[10px] text-amber">{completed} / {steps.length}</span></div><div className="h-1 overflow-hidden rounded-full bg-line"><div className="h-full bg-amber transition-all" style={{ width: `${(completed / steps.length) * 100}%` }} /></div><div className="mt-5 space-y-2">{steps.map((step, index) => <button key={step.title} onClick={() => setChecked((current) => current.map((value, i) => i === index ? !value : value))} className="flex w-full items-start gap-3 rounded-md border border-line bg-obsidian p-3 text-left transition-colors hover:border-zinc-600" aria-pressed={checked[index]}><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${checked[index] ? "border-amber bg-amber text-obsidian" : "border-zinc-700 text-zinc-500"}`}>{checked[index] ? <Check size={13} /> : <ChevronRight size={12} />}</span><span><span className={`block text-sm ${checked[index] ? "text-zinc-500 line-through" : "text-ink"}`}>{step.title}</span><span className="mt-1 block text-xs leading-5 text-muted">{step.description}</span></span></button>)}</div></div>;
}
