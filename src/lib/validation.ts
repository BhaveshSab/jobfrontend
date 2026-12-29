import { z } from "zod";

export const checkoutInputSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(254),
  // Unknown fields (including a client-supplied amount) are stripped. The
  // server always derives amountPaise and tier from its own pricing policy.
});

export const checkoutVerifySchema = z.preprocess((value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  const input = value as Record<string, unknown>;
  return {
    ...input,
    razorpayOrderId: input.razorpayOrderId ?? input.razorpay_order_id,
    razorpayPaymentId: input.razorpayPaymentId ?? input.razorpay_payment_id,
    razorpaySignature: input.razorpaySignature ?? input.razorpay_signature ?? input.signature,
  };
}, z.object({
  razorpayOrderId: z.string().trim().min(3).max(120),
  razorpayPaymentId: z.string().trim().min(3).max(120),
  razorpaySignature: z.string().trim().min(3).max(200).optional(),
}));

export const recoveryRequestSchema = z.object({
  email: z.string().trim().email().max(254),
});

export const recoveryVerifySchema = z.object({
  email: z.string().trim().email().max(254),
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code"),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1).max(200),
});

export const orderIdSchema = z.object({
  id: z.string().trim().min(1).max(80),
});
