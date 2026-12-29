import { describe, expect, it } from "vitest";
import { createHmac } from "node:crypto";
import { hmacSha256, newDownloadToken, sha256, verifyRazorpaySignature, verifyWebhookSignature } from "@/lib/security";

 describe("payment and token cryptography", () => {
  it("accepts a valid Razorpay HMAC-SHA256 signature", () => {
    const signature = hmacSha256("order_123|pay_123", "test-secret");
    expect(verifyRazorpaySignature("order_123", "pay_123", signature, "test-secret")).toBe(true);
  });

  it("rejects tampered payment signatures and wrong-length values", () => {
    const signature = hmacSha256("order_123|pay_123", "test-secret");
    expect(verifyRazorpaySignature("order_123", "pay_123", `${signature.slice(0, -1)}0`, "test-secret")).toBe(false);
    expect(verifyRazorpaySignature("order_123", "pay_123", "bad", "test-secret")).toBe(false);
  });

  it("verifies the exact raw webhook body", () => {
    const raw = JSON.stringify({ event: "payment.captured", value: 1 });
    const signature = createHmac("sha256", "webhook-secret").update(raw).digest("hex");
    expect(verifyWebhookSignature(raw, signature, "webhook-secret")).toBe(true);
    expect(verifyWebhookSignature(`${raw} `, signature, "webhook-secret")).toBe(false);
  });

  it("stores only a SHA-256 hash of a random download token", () => {
    const token = newDownloadToken();
    expect(token.raw).toHaveLength(43);
    expect(token.hash).toBe(sha256(token.raw));
    expect(token.hash).not.toBe(token.raw);
  });
});
