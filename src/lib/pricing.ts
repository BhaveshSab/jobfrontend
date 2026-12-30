import { siteConfig } from "@/config/site";
import type { OrderTier, PricingInfo } from "@/lib/types";

export const EARLY_BIRD_PAISE = siteConfig.earlyBirdPricePaise;
export const STANDARD_PAISE = siteConfig.standardPricePaise;

/** Pure pricing policy: order #51 and later always use the standard price. */
export function resolvePricing(paidEarlyBirdCount: number): Pick<PricingInfo, "amountPaise" | "tier" | "slotsRemaining"> {
  const count = Number.isFinite(paidEarlyBirdCount) ? Math.max(0, Math.floor(paidEarlyBirdCount)) : 0;
  const isEarlyBird = count < siteConfig.earlyBirdCap;
  return {
    amountPaise: isEarlyBird ? EARLY_BIRD_PAISE : STANDARD_PAISE,
    tier: (isEarlyBird ? "early_bird" : "standard") as OrderTier,
    slotsRemaining: Math.max(0, siteConfig.earlyBirdCap - count),
  };
}

export function pricingWithRelease(paidEarlyBirdCount: number, releaseVersion: string): PricingInfo {
  return { ...resolvePricing(paidEarlyBirdCount), paidEarlyBirdCount, releaseVersion };
}
