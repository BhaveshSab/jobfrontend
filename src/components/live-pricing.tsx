"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import type { PricingInfo } from "@/lib/types";

const fallback: PricingInfo = {
  amountPaise: siteConfig.earlyBirdPricePaise,
  tier: "early_bird",
  slotsRemaining: siteConfig.earlyBirdCap,
  paidEarlyBirdCount: 0,
  releaseVersion: siteConfig.currentVersion,
};

export function usePricing() {
  const [pricing, setPricing] = useState<PricingInfo>(fallback);
  useEffect(() => {
    let active = true;
    fetch("/api/pricing", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (active && data) setPricing(data); })
      .catch(() => { /* Keep the graceful local fallback. */ });
    return () => { active = false; };
  }, []);
  return pricing;
}

export function LivePricingPill() {
  const pricing = usePricing();
  const earlyBird = pricing.tier === "early_bird";
  return (
    <div className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-[10px] leading-4 text-muted sm:text-[11px]">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${earlyBird ? "bg-amber" : "bg-emerald"}`} />
      <span className="min-w-0 break-words">
        {earlyBird ? `Early Bird · ${pricing.slotsRemaining} of ${siteConfig.earlyBirdCap} spots left · ${siteConfig.earlyBirdPrice} once, then ${siteConfig.standardPrice}` : `Standard access · ${siteConfig.standardPrice} once · Early Bird closed`}
      </span>
    </div>
  );
}
