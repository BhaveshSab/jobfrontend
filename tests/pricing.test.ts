import { describe, expect, it } from "vitest";
import { resolvePricing } from "@/lib/pricing";
import { checkoutInputSchema } from "@/lib/validation";

 describe("server-side pricing policy", () => {
  it("keeps the first 50 paid early-bird orders at ₹300", () => {
    expect(resolvePricing(0)).toMatchObject({ amountPaise: 30000, tier: "early_bird", slotsRemaining: 50 });
    expect(resolvePricing(49)).toMatchObject({ amountPaise: 30000, tier: "early_bird", slotsRemaining: 1 });
  });

  it("flips order #51 and later to ₹499", () => {
    expect(resolvePricing(50)).toMatchObject({ amountPaise: 49900, tier: "standard", slotsRemaining: 0 });
    expect(resolvePricing(51)).toMatchObject({ amountPaise: 49900, tier: "standard", slotsRemaining: 0 });
  });

  it("strips a tampered client amount instead of trusting it", () => {
    const parsed = checkoutInputSchema.parse({ name: "Test Buyer", email: "buyer@example.com", amountPaise: 1, tier: "standard" });
    expect(parsed).toEqual({ name: "Test Buyer", email: "buyer@example.com" });
    expect("amountPaise" in parsed).toBe(false);
  });
});
