import { Badge } from "@/components/ui/badge";

const steps = [
  {
    title: "Day 0 · Human Review",
    copy: "Initial cold email sits in Gmail Drafts. You read it, attach anything requested, and press Send yourself.",
    badge: "you send",
  },
  {
    title: "Pre-Check Guard",
    copy: "Automatically scans the thread for replies, bounces, or out-of-office messages. Skips if anything is found.",
    badge: "guarded",
  },
  {
    title: "Day 4 · Short Bump",
    copy: "Sends a 30–50 word in-thread follow-up only when the thread is clear, plus a one-line Telegram receipt.",
    badge: "configurable",
  },
  {
    title: "Day 10 · Final Bump",
    copy: "Sends one last 30–50 word in-thread follow-up after the same reply, bounce, and out-of-office checks. Both intervals are configurable via FOLLOWUP_DAY_1 and FOLLOWUP_DAY_2.",
    badge: "final touch",
  },
] as const;

export function FollowupTimeline() {
  return (
    <ol className="grid min-w-0 list-none gap-3 md:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="min-w-0 rounded-lg border border-line bg-obsidian p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-zinc-600">0{index + 1}</span>
            <Badge className="max-w-full whitespace-normal text-[9px] text-emerald">{step.badge}</Badge>
          </div>
          <h3 className="mt-4 text-sm font-semibold leading-5 text-ink">{step.title}</h3>
          <p className="mt-2 text-xs leading-5 text-muted">{step.copy}</p>
        </li>
      ))}
    </ol>
  );
}
