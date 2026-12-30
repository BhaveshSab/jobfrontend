import { Check, Mail, MessageSquare, Monitor } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function PipelineConsole() {
  return (
    <div className="relative mx-auto min-w-0 w-full max-w-[520px]">
      <div className="absolute -left-3 -top-3 h-full w-full rounded-xl border border-line/60" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2"><MessageSquare size={14} className="text-amber" /><span className="font-mono text-[11px] text-muted">JobAuto · Telegram</span></div>
          <Badge className="border-emerald/30 px-2 py-0.5 text-[9px] text-emerald"><span className="h-1 w-1 rounded-full bg-emerald" />local preview</Badge>
        </div>
        <div className="space-y-4 px-4 py-5 sm:px-5">
          <div className="max-w-[88%] rounded-lg rounded-br-sm border border-line bg-[#27272a] p-3">
            <p className="font-mono text-[9px] text-zinc-500">You</p>
            <p className="mt-1 break-words text-xs leading-5 text-zinc-200">Drop a careers link, LinkedIn post, or job ID.</p>
          </div>
          <div className="max-w-[92%] rounded-lg rounded-bl-sm border border-emerald/25 bg-emerald/5 p-3">
            <p className="flex items-start gap-2 text-[11px] leading-5 text-emerald"><Check size={13} className="mt-0.5 shrink-0" />Sample drafts ready in Gmail Drafts · daily digest included</p>
          </div>
          <div className="rounded-lg border border-line bg-obsidian p-3">
            <div className="flex items-center gap-2"><Monitor size={14} className="text-amber" /><span className="font-mono text-[10px] text-zinc-300">Your local Chrome window</span></div>
            <p className="mt-2 text-[11px] leading-5 text-muted">Form filled · paused before Submit for your review</p>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-line bg-obsidian/60">
          <div className="border-r border-line p-3 sm:p-4"><p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Initial email</p><p className="mt-1 font-mono text-xs text-ink">Gmail Drafts</p></div>
          <div className="border-r border-line p-3 sm:p-4"><p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Follow-ups</p><p className="mt-1 font-mono text-xs text-emerald">Day 4 / 10</p></div>
          <div className="p-3 sm:p-4"><p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Referrals</p><p className="mt-1 flex items-center gap-1 font-mono text-xs text-ink"><Mail size={11} className="text-amber" />Auto-connect</p></div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-zinc-500"><span>windows · mac · local chrome</span><span className="text-emerald">● auto-connect · DMs + emails reviewed</span></div>
    </div>
  );
}
