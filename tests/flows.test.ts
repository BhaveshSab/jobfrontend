import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import {
  claimDownload,
  createOrderRecord,
  createRecoveryOtp,
  fulfillOrderRecord,
  getTokenDetails,
  refundOrder,
  resetMemoryStoreForTests,
  verifyRecoveryOtp,
} from "@/lib/store";
import { DownloadError, evaluateDownload } from "@/lib/download-policy";
import { sha256 } from "@/lib/security";

async function paidOrder(razorpayOrderId = "order_flow_test") {
  await createOrderRecord({
    name: "Flow Tester",
    email: "flow@example.com",
    amountPaise: 39900,
    tier: "early_bird",
    releaseVersion: "v1.0.0",
    razorpayOrderId,
  });
  const result = await fulfillOrderRecord({ razorpayOrderId, razorpayPaymentId: `pay_${razorpayOrderId}` });
  if (!result.tokenRaw) throw new Error("Expected a token");
  return { order: result.order, raw: result.tokenRaw };
}

describe("order, download, and recovery flows", () => {
  beforeEach(() => {
    resetMemoryStoreForTests();
    vi.useRealTimers();
  });
  afterEach(() => vi.useRealTimers());

  it("fulfills idempotently and revokes tokens on refund", async () => {
    const first = await paidOrder("order_idempotent");
    const duplicate = await fulfillOrderRecord({ razorpayOrderId: "order_idempotent", razorpayPaymentId: "pay_order_idempotent" });
    expect(duplicate.created).toBe(false);
    expect(duplicate.tokenRaw).toBeNull();
    expect((await getTokenDetails(sha256(first.raw)))?.order.status).toBe("paid");
    expect(await refundOrder("order_idempotent")).toBe(true);
    expect((await getTokenDetails(sha256(first.raw)))?.token.revoked).toBe(true);
    await expect(claimDownload(sha256(first.raw))).rejects.toMatchObject({ status: 403 });
  });

  it("rejects invalid, expired, revoked, refunded, and over-limit downloads", async () => {
    const { order, raw } = await paidOrder("order_download_policy");
    const details = await getTokenDetails(sha256(raw));
    if (!details) throw new Error("Expected token details");
    await expect(claimDownload("not-a-real-token")).rejects.toMatchObject({ status: 404 });
    expect(() => evaluateDownload({ ...details.token, expiresAt: new Date(Date.now() - 1) }, order)).toThrowError(DownloadError);
    expect(() => evaluateDownload({ ...details.token, revoked: true }, order)).toThrowError(DownloadError);
    expect(() => evaluateDownload({ ...details.token, downloadCount: details.token.maxDownloads }, order)).toThrowError(DownloadError);
    expect(() => evaluateDownload(details.token, { ...order, status: "refunded" })).toThrowError(DownloadError);
  });

  it("prevents concurrent claims from exceeding maxDownloads", async () => {
    const { raw } = await paidOrder("order_race");
    const hash = sha256(raw);
    const results = await Promise.allSettled(Array.from({ length: 8 }, () => claimDownload(hash)));
    expect(results.filter((result) => result.status === "fulfilled")).toHaveLength(3);
    expect(results.filter((result) => result.status === "rejected")).toHaveLength(5);
    const details = await getTokenDetails(hash);
    expect(details?.token.downloadCount).toBe(3);
    expect(details?.order.totalDownloads).toBe(3);
  });

  it("returns no OTP for unknown emails and enforces five attempts", async () => {
    await paidOrder("order_recovery");
    expect(await createRecoveryOtp("unknown@example.com")).toBeNull();
    const { code } = (await createRecoveryOtp("flow@example.com"))!;
    const wrong = code === "000000" ? "000001" : "000000";
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(await verifyRecoveryOtp("flow@example.com", wrong)).toBeNull();
    }
    expect(await verifyRecoveryOtp("flow@example.com", code)).toBeNull();
  });

  it("enforces the 15-minute OTP expiry", async () => {
    await paidOrder("order_otp_expiry");
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));
    const { code } = (await createRecoveryOtp("flow@example.com"))!;
    vi.advanceTimersByTime(16 * 60 * 1000);
    expect(await verifyRecoveryOtp("flow@example.com", code)).toBeNull();
  });
});
