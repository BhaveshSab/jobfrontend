"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Command } from "lucide-react";

const groups = [
  {
    title: "Link & Text Intake",
    items: [
      { command: "linkedin.com / lnkd.in", description: "Paste a LinkedIn post URL for role research and a companion comment or DM draft." },
      { command: "careers URL + optional note", description: "Paste a careers or job URL and add context such as ‘focus on backend role’." },
      { command: "full JD text", description: "Paste the complete job description when a page cannot be read directly." },
    ],
  },
  {
    title: "Daily Outreach & Drafts",
    items: [
      { command: "/run", description: "Read public posts, blogs, changelogs, and public GitHub repos/code before saving initial emails to Gmail Drafts." },
      { command: "/today", description: "See the daily digest with each company's pick reason and public sources read." },
      { command: "/list", description: "List the current outreach batch and its one-line receipt status." },
      { command: "/hr <profile-url or bio>", description: "Research public profile, posts, blogs, changelogs, and public GitHub code; save a tailored email to Gmail Drafts." },
    ],
  },
  {
    title: "Form Autofill",
    items: [
      { command: "/fill <application-url>", description: "Fill known fields in a visible browser and pause before Submit for your review." },
    ],
  },
  {
    title: "LinkedIn Referrals & Dashboard",
    items: [
      { command: "/refer <job-url> [count]", description: "Preview an alumni-first referral run with recent activity checks." },
      { command: "/refer go <job-url> [count]", description: "Send alumni-first connection requests automatically via local Chrome and queue referral DM drafts in /dm-review." },
      { command: "/referral <count> <career-url>", description: "Connection requests only: alumni-first ranking and recent activity checks, then automatic requests via local Chrome." },
      { command: "/ref-sync [count]", description: "Sync local referral status and refresh request and DM draft status." },
      { command: "/dashboard", description: "Open local /dm-review for referral DM drafts at 127.0.0.1:8765/dm-review." },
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
