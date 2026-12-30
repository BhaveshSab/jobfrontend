"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Command } from "lucide-react";

const groups = [
  {
    title: "Bot & Scheduling",
    items: [
      { command: "/start or /help", description: "Shows the bot help text." },
      { command: "/status", description: "Shows state, uptime, auto-start, last run, pending drafts, follow-up days, and the draft-only note." },
      { command: "/pause", description: "Pauses scheduled daily batches and automatic follow-ups." },
      { command: "/resume", description: "Unpauses the bot and shows the next scheduled window." },
    ],
  },
  {
    title: "Link & Text Intake",
    items: [
      { command: "linkedin.com / lnkd.in", description: "Paste a LinkedIn post URL with optional role/work mode, such as Backend Intern Remote Only or Backend Intern Remote and Summer Only." },
      { command: "careers URL + optional note", description: "Accepts any other http/https careers-page or job-post link." },
      { command: "full JD text", description: "Accepts full pasted job-post text (40+ characters). /hr also accepts role and work mode." },
    ],
  },
  {
    title: "Daily Outreach & Drafts",
    items: [
      { command: "/resumes or /cv", description: "Lists uploaded resumes with tags, default mark, and proof-bank count." },
      { command: "/run", description: "Starts today's draft batch now. Reads public posts, blogs, changelogs, and public GitHub repos/code before saving initial emails to Gmail Drafts." },
      { command: "/today", description: "Shows today's company list, pick reasons, and public sources read." },
      { command: "/list", description: "Shows recent Gmail drafts and the current outreach batch's one-line receipt status." },
      { command: "/hr <recruiter-profile-url or profile text> [Role] [Remote Only | Remote and Summer Only | Summer Only]", description: "Finds the recruiter's email, researches public profile, posts, blogs, changelogs, and public GitHub code, and saves a tailored email to Gmail Drafts. Never sends." },
    ],
  },
  {
    title: "Form Autofill",
    items: [
      { command: "/fill <application-url>", description: "Opens a visible browser, fills the form, and stops before Submit." },
      { command: "fill (bare word)", description: "Continues a paused autofill run after sign-in or a human step." },
      { command: "Mark Applied (ja:mark:<run_id>)", description: "Inline autofill-card button to mark a run as applied." },
      { command: "Fill form (ja:fill:<run_id>)", description: "Inline autofill-card button to fill the form." },
    ],
  },
  {
    title: "LinkedIn Referrals & Dashboard",
    items: [
      { command: "/refer <job-url> [count] [dm=N]", description: "Dry run: lists engineers at the company, senior first. Optional dm=N." },
      { command: "/refer go <job-url> [count] [dm=N]", description: "Sends connection requests one by one, then drafts DMs for existing connections." },
      { command: "/refer-send <job-url> [count] [dm=N]", description: "Same apply mode as /refer go." },
      { command: "/referal <count> <career-page-link>", description: "Alias for /referral: sends connection requests one by one for that job posting; no DM step." },
      { command: "/referral <count> <career-url>", description: "Sends connection requests one by one for that job posting; no DM step." },
      { command: "/ref-sync [count]", description: "Drafts DMs to existing 1st-degree connections at the last job's company. Nothing is sent." },
      { command: "/dashboard", description: "Opens the DM review dashboard at 127.0.0.1:8765/dm-review." },
    ],
  },
  {
    title: "Notes & Safety",
    items: [
      { command: "owner chat only", description: "Commands only work from the owner Telegram chat ID." },
      { command: "/resume vs /resumes", description: "/resume unpauses the bot; /resumes lists uploaded resumes. Use bare fill to continue a paused form." },
      { command: "Gmail Drafts only", description: "Initial emails stay in Gmail Drafts and are never auto-sent. Follow-ups are auto-sent after reply/bounce/OOO checks." },
      { command: "apply-mode safety", description: "Connection requests use alumni-first ranking, recent activity/post checks, and the logged-in local Chrome session. Referral DM drafts queue in /dm-review and are not sent automatically." },
      { command: "/fill never submits", description: "The form stops before Submit for your review." },
    ],
  },
] as const;

export function CommandCheatsheet() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-5 min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full min-w-0 items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-900 sm:px-6"
        aria-expanded={open}
        aria-controls="telegram-command-reference"
      >
        <span className="flex min-w-0 items-center gap-3">
          <Command size={16} className="shrink-0 text-amber" />
          <span className="text-sm font-medium text-ink">View All Telegram Commands</span>
        </span>
        <ChevronDown size={17} className={`shrink-0 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="telegram-command-reference"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line"
          >
            <div className="grid min-w-0 gap-6 p-5 sm:p-6 lg:grid-cols-2">
              {groups.map((group) => (
                <section key={group.title} className="min-w-0">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber">{group.title}</h3>
                  <div className="mt-4 space-y-4">
                    {group.items.map((item) => (
                      <div key={item.command} className="min-w-0">
                        <code className="inline-block max-w-full break-all rounded border border-line bg-obsidian px-2 py-1 font-mono text-[10px] leading-4 text-zinc-300">{item.command}</code>
                        <p className="mt-2 text-xs leading-5 text-muted">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
