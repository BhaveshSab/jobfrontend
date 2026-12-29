import { checkoutVerifySchema } from "@/lib/validation";
import { clientIpHash, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { verifyRazorpaySignature } from "@/lib/security";
import { findOrderByRazorpayOrderId } from "@/lib/store";
import { apiJson, errorJson } from "@/lib/api";
import { fulfillOrder, successPath } from "@/lib/fulfillment";
import { isMockPaymentsEnabled, isRazorpayConfigured } from "@/lib/razorpay";
import { serverConfig } from "@/config/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const limit = rateLimit(`verify:${clientIpHash(req)}`, 12, 60_000);
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorJson("Invalid JSON body.", 400);
  }
  const parsed = checkoutVerifySchema.safeParse(body);
  if (!parsed.success) return errorJson("Invalid payment verification details.", 400);
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = parsed.data;

  try {
    const order = await findOrderByRazorpayOrderId(razorpayOrderId);
    if (!order || order.status === "refunded") return errorJson("Order not found or not payable.", 404);
    const isMockOrder = razorpayOrderId.startsWith("order_mock_");
    if (isMockOrder) {
      if (!isMockPaymentsEnabled() || !razorpayPaymentId.startsWith("pay_mock_")) {
        return errorJson("Mock payment is not enabled for this deployment.", 403);
      }
    } else if (
      !isRazorpayConfigured() ||
      !razorpaySignature ||
      !verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature, serverConfig.razorpayKeySecret)
    ) {
      return errorJson("Payment signature verification failed.", 400);
    }

    const result = await fulfillOrder({ razorpayOrderId, razorpayPaymentId });
    return apiJson({
      ok: true,
      orderId: result.order.id,
      redirectUrl: successPath(result.order.id, result.tokenRaw),
    });
  } catch {
    return errorJson("Payment could not be verified. If you were charged, use /recover or contact support.", 400);
  }
}
