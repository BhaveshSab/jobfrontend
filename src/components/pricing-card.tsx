"use client";

import { Check, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CheckoutButton } from "@/components/checkout-button";
import { usePricing } from "@/components/live-pricing";
import { formatInr } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const included = [
  "Telegram bot interface (10+ commands & link drops)",
  "Full downloadable source code zip",
  "Visible-browser form autofill",
  "Alumni-first auto-connect + local /dm-review DM drafts",
  "Automatic Day 4 & Day 10 reply-safe follow-ups",
  "start-jobauto-chrome.bat launcher",
  "setup.bat / setup.sh quickstart",
  "10-minute setup walkthrough",
  "v1.x bugfix updates via private channel",
  "Expiring download link + email receipt",
];

export function PricingCard() {
  const pricing = usePricing();
  const earlyBird = pricing.tier === "early_bird";
  return (
    <div className="relative overflow-hidden rounded-xl border border-amber/40 bg-surface shadow-panel">
      <div className="border-b border-line p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3"><Badge className="border-amber/40 text-amber"><ShieldCheck size={12} />{earlyBird ? "early bird" : "standard access"}</Badge><span className="font-mono text-[10px] text-zinc-500">{siteConfig.currentVersion}</span></div>
        <div className="mt-7 flex items-end gap-3"><span className="font-mono text-5xl font-semibold tracking-[-0.08em] text-ink sm:text-6xl">{formatInr(pricing.amountPaise)}</span><span className="pb-2 text-sm text-muted">once</span></div>
        <p className="mt-3 text-sm text-muted">{earlyBird ? `First ${siteConfig.earlyBirdCap} paid orders · ${pricing.slotsRemaining} slots remaining` : "Early Bird has closed · one-time standard price"}</p>
        <CheckoutButton className="mt-7 w-full" />
        <p className="mt-3 text-center font-mono text-[10px] text-zinc-500">UPI · Cards · NetBanking · Razorpay</p>
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">What is included</p>
        <ul className="mt-5 space-y-3">{included.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-300"><Check size={15} className="mt-1 shrink-0 text-emerald" />{item}</li>)}</ul>
        <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">Telegram control · Gmail Drafts · local Chrome · auto-connect + DM review</p>
      </div>
    </div>
  );
}
