import "server-only";
import { getAppBaseUrl } from "@/config/server";
import { sendReceiptEmail } from "@/lib/email";
import { fulfillOrderRecord, issueTokenForOrder } from "@/lib/store";
import type { FulfillmentResult, OrderRecord } from "@/lib/types";

function successUrl(orderId: string, token: string) {
  const url = new URL("/success", `${getAppBaseUrl()}/`);
  url.searchParams.set("order", orderId);
  url.searchParams.set("token", token);
  return url.toString();
}

async function deliverReceipt(order: OrderRecord, tokenRaw: string, kind: "receipt" | "download") {
  try {
    await sendReceiptEmail({
      to: order.email,
      name: order.name,
      orderId: order.id,
      version: order.releaseVersion,
      successUrl: successUrl(order.id, tokenRaw),
      kind,
    });
  } catch {
    // Never include the recipient, success URL, token, or provider error in logs.
    console.error("[email] Delivery failed; the buyer can use /recover.");
  }
}

export async function fulfillOrder(input: {
  razorpayOrderId: string;
  razorpayPaymentId?: string | null;
}): Promise<FulfillmentResult> {
  const result = await fulfillOrderRecord(input);
  if (result.created && result.tokenRaw) {
    await deliverReceipt(result.order, result.tokenRaw, "receipt");
  }
  return result;
}

export async function sendFreshDownloadLink(orderId: string) {
  const result = await issueTokenForOrder(orderId);
  await deliverReceipt(result.order, result.tokenRaw, "download");
  return result;
}

export function successPath(orderId: string, tokenRaw?: string | null) {
  const params = new URLSearchParams({ order: orderId });
  if (tokenRaw) params.set("token", tokenRaw);
  return `/success?${params.toString()}`;
}
