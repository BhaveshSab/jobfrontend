import { Plus } from "lucide-react";

export const faqItems = [
  {
    q: "Will it send cold emails or LinkedIn DMs without my permission?",
    a: "No. Initial emails always go to Gmail Drafts for your nightly review, with your resume attached when requested. /fill stops before Submit, and referral DM drafts queue in /dm-review for your Copy & Open review—they are not sent automatically. Connection requests are different: JobAuto prioritizes college alumni, checks recent activity/posts, and sends personalized requests automatically through your logged-in local Chrome. Only optional Day 4/10 follow-ups auto-send after reply, bounce, and out-of-office checks; adjust them with FOLLOWUP_DAY_1 and FOLLOWUP_DAY_2.",
  },
  {
    q: "Does it spam every recruiter or read private code?",
    a: "No. JobAuto reads public posts, blogs, changelogs, and public GitHub repos/code before drafting. It does not read private code or paywalled articles. Signal and role-fit scoring narrow the leads, and MX plus verifier-waterfall checks run before drafting. Invalid or risky addresses are skipped. Initial emails stay in Gmail Drafts for your review.",
  },
  {
    q: "Does it automatically send LinkedIn connection requests or DMs?",
    a: "Connection requests: yes. JobAuto ranks college alumni first, checks recent activity/posts, and sends personalized connection requests automatically through your logged-in local Chrome. Referral DMs: drafts are queued in /dm-review for your Copy & Open review and are not sent automatically. /fill also stops before Submit.",
  },
  {
    q: "Is the LinkedIn referral feature safe?",
    a: "It has guardrails, not a guarantee. The flow uses your own logged-in local Chrome window—not a cloud bot—with alumni-first ranking, recent activity checks, and conservative user-set limits. Connection requests send automatically; referral DM drafts stay in /dm-review for Copy & Open review. LinkedIn's User Agreement restricts automated actions, so use conservative counts at your own discretion and accept responsibility for compliance.",
  },
  {
    q: "What runs on Windows vs. Mac for Chrome referrals?",
    a: "start-jobauto-chrome.bat ships ready for Windows. On Mac, use: open -a 'Google Chrome' --args --remote-debugging-port=9222 --user-data-dir=/tmp/jobauto-chrome. On Linux, use: google-chrome --remote-debugging-port=9222 --user-data-dir=/tmp/jobauto-chrome. The equivalent Chrome remote-debugging launch command is included in the quickstart.",
  },
  {
    q: "What can I do from Telegram?",
    a: "Drop links, job IDs, or recruiter profiles; run daily batches; fill forms; review referral DM drafts; and configure follow-ups—all from one chat.",
  },
  {
    q: "Do I bring my own keys?",
    a: "Yes. JobAuto is BYOK: connect your own Telegram bot, LLM, email, and SMTP credentials and keep them in your local environment.",
  },
  {
    q: "Why pay ₹399 when there are free job-search repos on GitHub?",
    a: "Free repos handle individual tasks very well: per-JD resume rewriting, Naukri or Wellfound autofill, or free-plan startup email discovery. JobAuto bundles public-source research, multi-verifier checks, reply-safe Gmail Day 4/10 follow-ups, alumni-first referral automation, deterministic multi-resume merging, visible /fill autofill that stops before Submit, and Telegram control in one local Python setup. BYOK keys and an awake laptop are required; no interview outcome is guaranteed.",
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
