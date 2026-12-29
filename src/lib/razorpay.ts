import "server-only";
import { randomBytes } from "node:crypto";
import { serverConfig } from "@/config/server";

export function isRazorpayConfigured() {
  return Boolean(serverConfig.razorpayKeyId && serverConfig.razorpayKeySecret);
}

export function isMockPaymentsEnabled() {
  return process.env.ALLOW_MOCK_PAYMENTS === "true" || process.env.NODE_ENV !== "production";
}

export function mockOrderId() {
  return `order_mock_${randomBytes(12).toString("hex")}`;
}

export function mockPaymentId() {
  return `pay_mock_${randomBytes(12).toString("hex")}`;
}

export async function createRazorpayOrder(input: {
  amountPaise: number;
  receipt: string;
  tier: string;
  releaseVersion: string;
}) {
  if (!isRazorpayConfigured()) throw new Error("Razorpay is not configured");
  const imported = await import("razorpay");
  const Razorpay = (imported as any).default || (imported as any);
  const client = new Razorpay({ key_id: serverConfig.razorpayKeyId, key_secret: serverConfig.razorpayKeySecret });
  const order = await client.orders.create({
    amount: input.amountPaise,
    currency: "INR",
    receipt: input.receipt,
    notes: { tier: input.tier, releaseVersion: input.releaseVersion },
  });
  return order as { id: string };
}
