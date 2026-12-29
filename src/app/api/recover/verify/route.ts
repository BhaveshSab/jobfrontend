import { recoveryVerifySchema } from "@/lib/validation";
import { clientIpHash, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { issueTokenForOrder, verifyRecoveryOtp } from "@/lib/store";
import { apiJson, errorJson } from "@/lib/api";
import { successPath } from "@/lib/fulfillment";
import { DownloadError } from "@/lib/download-policy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const limit = rateLimit(`recover-verify:${clientIpHash(req)}`, 10, 60_000);
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorJson("Invalid JSON body.", 400);
  }
  const parsed = recoveryVerifySchema.safeParse(body);
  if (!parsed.success) return errorJson("Enter your email and 6-digit code.", 400);
  try {
    const verified = await verifyRecoveryOtp(parsed.data.email, parsed.data.code);
    if (!verified) return errorJson("Invalid or expired recovery code.", 400);
    const issued = await issueTokenForOrder(verified.order.id);
    return apiJson({ ok: true, redirectUrl: successPath(issued.order.id, issued.tokenRaw) });
  } catch (error) {
    if (error instanceof DownloadError) return errorJson(error.message, error.status);
    return errorJson("Invalid or expired recovery code.", 400);
  }
}
