import { z } from "zod";
import { verifyWebhookSignature } from "@/lib/security";
import { refundOrder } from "@/lib/store";
import { apiJson, errorJson } from "@/lib/api";
import { fulfillOrder } from "@/lib/fulfillment";
import { serverConfig } from "@/config/server";

export const dynamic = "force-dynamic";

const webhookSchema = z.object({
  event: z.string().max(80).optional(),
  payload: z.object({
    payment: z.object({
      entity: z.object({ id: z.string().max(120).optional(), order_id: z.string().max(120).optional() }).passthrough().optional(),
    }).passthrough().optional(),
    order: z.object({
      entity: z.object({
        id: z.string().max(120).optional(),
        payments: z.object({ items: z.array(z.object({ id: z.string().max(120).optional() }).passthrough()).optional() }).passthrough().optional(),
      }).passthrough().optional(),
    }).passthrough().optional(),
    refund: z.object({
      entity: z.object({ order_id: z.string().max(120).optional() }).passthrough().optional(),
    }).passthrough().optional(),
  }).passthrough().optional(),
}).passthrough();

type WebhookPayload = z.infer<typeof webhookSchema>;

export async function POST(req: Request) {
  // Razorpay signs the exact raw bytes; do not parse and re-stringify first.
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature") || "";
  if (!verifyWebhookSignature(rawBody, signature, serverConfig.razorpayWebhookSecret)) {
    return errorJson("Invalid webhook signature.", 400);
  }

  let event: WebhookPayload;
  try {
    const parsed = webhookSchema.safeParse(JSON.parse(rawBody));
    if (!parsed.success) return errorJson("Invalid webhook payload.", 400);
    event = parsed.data;
  } catch {
    return errorJson("Invalid webhook payload.", 400);
  }

  try {
    if (event.event === "payment.captured") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        await fulfillOrder({ razorpayOrderId: payment.order_id, razorpayPaymentId: payment.id });
      }
    } else if (event.event === "order.paid") {
      const order = event.payload?.order?.entity;
      const paymentId = event.payload?.payment?.entity?.id || order?.payments?.items?.[0]?.id;
      if (order?.id) await fulfillOrder({ razorpayOrderId: order.id, razorpayPaymentId: paymentId });
    } else if (event.event === "refund.processed") {
      const razorpayOrderId = event.payload?.refund?.entity?.order_id;
      if (razorpayOrderId) await refundOrder(razorpayOrderId);
    }
    return apiJson({ received: true });
  } catch {
    // A generic response avoids leaking order/payment details to callers.
    return errorJson("Webhook could not be processed.", 500);
  }
}
