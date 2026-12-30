import {
  CalendarClock,
  FileText,
  Link2,
  MailCheck,
  MousePointerClick,
  Send,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

const features = [
  {
    icon: Send,
    large: true,
    eyebrow: "DAILY STARTUP OUTREACH",
    title: "Personalized Cold Emails Drafted Daily",
    copy: "Reads public posts, blogs, changelogs, and public GitHub repos/code before writing tailored initial emails each day—plus Gmail job-alert internships whenever slots are open. Every initial email stays in Gmail Drafts, and you also get a daily digest explaining why each company was picked.",
    tags: ["Public posts, blogs, changelogs & repos", "Gmail Drafts review", "One-line Telegram receipts"],
    commands: ["/run", "/today", "/list"],
  },
  {
    icon: Users,
    large: true,
    eyebrow: "LINKEDIN AUTO-CONNECT + DM REVIEW",
    title: "Auto-Connect College Alumni & Review Referral DMs",
    copy: "Pass any job URL or Job ID. JobAuto ranks college alumni first, checks recent activity/posts, and sends personalized connection requests automatically through your logged-in local Chrome. In Requests + DM drafts mode, referral DM drafts queue in 127.0.0.1:8765/dm-review for your review.",
    tags: ["College alumni first", "Recent activity checks", "Auto-connect", "Job ID targeting"],
    commands: ["/refer", "/refer go", "/referral", "/ref-sync", "/dashboard"],
  },
  {
    icon: Link2,
    large: false,
    eyebrow: "LINK & TEXT INTAKE",
    title: "Drop a LinkedIn Post or Careers Page",
    copy: "Paste a linkedin.com/lnkd.in post, a careers link, or raw JD text—optionally with a quick note like ‘focus on backend role’. Reads the role and ‘How to apply’ block, fills subject line and screening answers, attaches your resume PDF if asked, and writes a companion LinkedIn comment or DM.",
    tags: [],
    commands: ["Paste URL or text"],
  },
  {
    icon: MailCheck,
    large: false,
    eyebrow: "HR & FOUNDER OUTREACH",
    title: "Recruiter Profile → Research-Backed Email",
    copy: "Send a recruiter or founder's LinkedIn profile URL (or pasted bio). JobAuto reads the public profile and latest post plus blogs, changelogs, and public GitHub repos/code, resolves their email through the finder waterfall, and saves a tailored cold email straight to Gmail Drafts.",
    tags: [],
    commands: ["/hr"],
  },
  {
    icon: MousePointerClick,
    large: false,
    eyebrow: "VISIBLE-BROWSER AUTOFILL",
    title: "Autofills Forms in Your Browser",
    copy: "Opens application portals in a visible browser window, fills known fields with live Telegram progress, and brings the form to your review before Submit.",
    tags: [],
    commands: ["/fill"],
  },
  {
    icon: CalendarClock,
    large: false,
    eyebrow: "REPLY-SAFE FOLLOW-UPS",
    title: "Automatic Day 4 & Day 10 Bumps",
    copy: "After you send in Gmail, JobAuto checks thread activity and sends concise 30–50 word in-thread follow-ups on Day 4 and Day 10. Telegram keeps you updated with one-line receipts.",
    tags: [],
    commands: ["FOLLOWUP_DAY_1=4", "FOLLOWUP_DAY_2=10"],
  },
] as const;

export function FeatureBento() {
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Reveal
            key={feature.title}
            delay={index * 0.04}
            className={feature.large ? "md:col-span-2 lg:col-span-2" : "md:col-span-1"}
          >
            <Card className="flex h-full min-w-0 flex-col p-5 transition-colors hover:border-zinc-600 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-obsidian text-amber">
                  <Icon size={18} />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">{feature.eyebrow}</span>
              </div>
              <h3 className={`mt-5 font-semibold tracking-[-0.025em] text-ink ${feature.large ? "text-xl sm:text-2xl" : "text-lg"}`}>{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{feature.copy}</p>
              <div className="mt-auto pt-6">
                {feature.tags.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {feature.tags.map((tag) => <Badge key={tag} className="max-w-full whitespace-normal normal-case tracking-normal">{tag}</Badge>)}
                  </div>
                )}
                <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                  {feature.commands.map((command) => (
                    <code key={command} className="max-w-full break-all rounded border border-line bg-obsidian px-2 py-1 font-mono text-[10px] leading-4 text-zinc-400">{command}</code>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        );
      })}
    </div>
  );
}
