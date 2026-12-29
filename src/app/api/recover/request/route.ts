import { recoveryRequestSchema } from "@/lib/validation";
import { clientIpHash, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { createRecoveryOtp } from "@/lib/store";
import { sendRecoveryOtpEmail } from "@/lib/email";
import { apiJson, errorJson } from "@/lib/api";

export const dynamic = "force-dynamic";

const genericResponse = {
  ok: true,
  message: "If a paid purchase exists for that email, a recovery code has been sent.",
};

export async function POST(req: Request) {
  const limit = rateLimit(`recover-request:${clientIpHash(req)}`, 5, 60 * 60_000);
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorJson("Invalid JSON body.", 400);
  }
  const parsed = recoveryRequestSchema.safeParse(body);
  if (!parsed.success) return errorJson("Enter a valid email address.", 400);
  try {
    const result = await createRecoveryOtp(parsed.data.email);
    if (result) {
      try {
        await sendRecoveryOtpEmail(result.order.email, result.code);
      } catch {
        console.error("[email] Recovery message delivery failed.");
      }
    }
    // Same status and body for known and unknown emails.
    return apiJson(genericResponse);
  } catch {
    return apiJson(genericResponse);
  }
}
