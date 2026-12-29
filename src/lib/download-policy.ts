import type { DownloadTokenRecord, OrderRecord } from "@/lib/types";

export class DownloadError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function evaluateDownload(
  token: DownloadTokenRecord | null,
  order: OrderRecord | null,
  now = new Date(),
) {
  if (!token || !order) throw new DownloadError(404, "This download link is invalid or no longer exists.");
  if (token.revoked || order.status === "refunded" || order.status !== "paid") {
    throw new DownloadError(403, "This download link is no longer active.");
  }
  if (token.expiresAt.getTime() <= now.getTime()) {
    throw new DownloadError(410, "This download link has expired. Request a fresh link.");
  }
  if (token.downloadCount >= token.maxDownloads || order.totalDownloads >= order.maxLifetimeDownloads) {
    throw new DownloadError(429, "This purchase has reached its download limit. Contact support to reset it.");
  }
  return { token, order };
}

export function canAttemptOtp(otp: { expiresAt: Date; attempts: number; consumed: boolean } | null, now = new Date()) {
  if (!otp || otp.consumed || otp.attempts >= 5 || otp.expiresAt.getTime() <= now.getTime()) return false;
  return true;
}
