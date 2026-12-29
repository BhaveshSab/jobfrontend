import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

export function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function newDownloadToken() {
  const raw = randomBytes(32).toString("base64url");
  return { raw, hash: sha256(raw) };
}

export function newOtpCode() {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

export function hmacSha256(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function safeEqual(actual: string, expected: string) {
  const a = Buffer.from(actual);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyRazorpaySignature(orderId: string, paymentId: string, signature: string, secret: string) {
  if (!secret || !signature) return false;
  const expected = hmacSha256(`${orderId}|${paymentId}`, secret);
  return safeEqual(signature, expected);
}

export function verifyWebhookSignature(rawBody: string, signature: string, secret: string) {
  if (!secret || !signature) return false;
  return safeEqual(signature, hmacSha256(rawBody, secret));
}

export function hashIp(ip: string, salt: string) {
  return createHmac("sha256", salt).update(ip || "unknown").digest("hex");
}
