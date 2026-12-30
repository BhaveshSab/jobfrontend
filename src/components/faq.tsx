import { Plus } from "lucide-react";

export const faqItems = [
  {
    q: "Will it send cold emails or LinkedIn DMs without my permission?",
    a: "No. Initial emails always go to Gmail Drafts for your nightly review, with your resume attached when requested. /fill stops before Submit, and /dm-review never sends DMs automatically—you click Copy & Open. Only optional Day 4/10 follow-ups auto-send after reply, bounce, and out-of-office checks; adjust them with FOLLOWUP_DAY_1 and FOLLOWUP_DAY_2.",
  },
  {
    q: "Does it spam every recruiter or read private code?",
    a: "No. Signal and role-fit scoring narrow the leads, only public accessible artifacts are researched, and MX plus verifier-waterfall checks run before drafting. Invalid or risky addresses are skipped, and private repos or paywalled articles are not read. Initial emails stay in Gmail Drafts for your review.",
  },
  {
    q: "Does it automatically send LinkedIn connection requests or DMs?",
    a: "No. Referral candidates, connection notes, and DMs are selected or queued in the local /dm-review dashboard. You click Copy & Open and send manually; /fill also stops before Submit.",
  },
  {
    q: "Is the LinkedIn referral feature safe?",
    a: "It has guardrails, not a guarantee. The review flow uses your own logged-in local Chrome window—not a cloud bot—with dry-run preview (/refer) and conservative user-set limits. Connection notes and DMs are reviewed through /dm-review and sent manually with Copy & Open. LinkedIn's User Agreement restricts automated actions, so use conservative counts at your own discretion and accept responsibility for compliance.",
  },
  {
    q: "What runs on Windows vs. Mac for Chrome referrals?",
    a: "start-jobauto-chrome.bat ships ready for Windows. On Mac, use: open -a 'Google Chrome' --args --remote-debugging-port=9222 --user-data-dir=/tmp/jobauto-chrome. On Linux, use: google-chrome --remote-debugging-port=9222 --user-data-dir=/tmp/jobauto-chrome. The equivalent Chrome remote-debugging launch command is included in the quickstart.",
  },
  {
    q: "What can I do from Telegram?",
    a: "Drop links, job IDs, or recruiter profiles; run daily batches; fill forms; review referrals; and configure follow-ups—all from one chat.",
  },
  {
    q: "Do I bring my own keys?",
    a: "Yes. JobAuto is BYOK: connect your own Telegram bot, LLM, email, and SMTP credentials and keep them in your local environment.",
  },
  {
    q: "What updates are included?",
    a: "Purchasers receive v1.x bugfix updates through the private updates channel.",
  },
  {
    q: "Where can I read the refund policy?",
    a: "See the Cancellation & Refund Policy for the current digital-delivery and refund terms.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqItems.map((item, index) => (
        <details key={item.q} className="group" open={index === 0}>
          <summary className="flex list-none items-center justify-between gap-4 py-5 text-left text-sm font-medium text-ink sm:text-base"><span>{item.q}</span><Plus size={17} className="faq-plus shrink-0 text-zinc-500 group-hover:text-amber" /></summary>
          <p className="max-w-3xl pb-6 pr-8 text-sm leading-7 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
