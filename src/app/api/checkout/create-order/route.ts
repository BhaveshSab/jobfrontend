import { randomBytes } from "node:crypto";
import { checkoutInputSchema } from "@/lib/validation";
import { clientIpHash, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { createOrderRecord, getPaidEarlyBirdCount, getCurrentRelease } from "@/lib/store";
import { resolvePricing } from "@/lib/pricing";
import { apiJson, errorJson } from "@/lib/api";
import { createRazorpayOrder, isMockPaymentsEnabled, isRazorpayConfigured, mockOrderId } from "@/lib/razorpay";
import { serverConfig } from "@/config/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const limit = rateLimit(`checkout:${clientIpHash(req)}`, 6, 60_000);
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorJson("Invalid JSON body.", 400);
  }
  const parsed = checkoutInputSchema.safeParse(body);
  if (!parsed.success) return errorJson(parsed.error.issues[0]?.message || "Invalid checkout details.", 400);

  try {
    // Read the authoritative count here, never from the request body.
    const paidEarlyBirdCount = await getPaidEarlyBirdCount();
    const pricing = resolvePricing(paidEarlyBirdCount);
    const release = await getCurrentRelease();
    const releaseVersion = release?.version || siteConfig.currentVersion;
    const configured = isRazorpayConfigured();
    const mock = !configured;
    const razorpayOrderId = mock ? mockOrderId() : "";
    const keyId = serverConfig.razorpayKeyId;

    if (!mock) {
      const razorpayOrder = await createRazorpayOrder({
        amountPaise: pricing.amountPaise,
        receipt: `ja_${randomBytes(8).toString("hex")}`,
        tier: pricing.tier,
        releaseVersion,
      });
      // The SDK response is authoritative for the order id.
      const created = await createOrderRecord({
        ...parsed.data,
        ...pricing,
        releaseVersion,
        razorpayOrderId: razorpayOrder.id,
        buyerIpHash: clientIpHash(req),
      });
      return apiJson({
        orderId: created.id,
        razorpayOrderId: razorpayOrder.id,
        amountPaise: created.amountPaise,
        currency: created.currency,
        keyId,
        mock: false,
        mockEnabled: isMockPaymentsEnabled(),
      });
    }

    const created = await createOrderRecord({
      ...parsed.data,
      ...pricing,
      releaseVersion,
      razorpayOrderId,
      buyerIpHash: clientIpHash(req),
    });
    return apiJson({
      orderId: created.id,
      razorpayOrderId,
      amountPaise: created.amountPaise,
      currency: created.currency,
      keyId: "",
      mock: true,
      mockEnabled: isMockPaymentsEnabled(),
    });
  } catch {
    // Do not log request bodies, emails, IP addresses, or provider responses.
    return errorJson("Checkout could not be created. Check the server configuration and try again.", 503);
  }
}
