import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHmac } from "node:crypto";

async function loadWebhook() {
  const store = await import("@/lib/store");
  store.resetMemoryStoreForTests();
  const order = await store.createOrderRecord({
    name: "Webhook Tester",
    email: "webhook@example.com",
    amountPaise: 39900,
    tier: "early_bird",
    releaseVersion: "v1.0.0",
    razorpayOrderId: "order_webhook_route",
  });
  const { POST } = await import("@/app/api/webhooks/razorpay/route");
  return { order, store, POST };
}

function webhookRequest(body: string) {
  const signature = createHmac("sha256", "webhook-route-secret").update(body).digest("hex");
  return new Request("http://localhost/api/webhooks/razorpay", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Razorpay-Signature": signature },
    body,
  });
}

describe("POST /api/webhooks/razorpay", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("RAZORPAY_WEBHOOK_SECRET", "webhook-route-secret");
    vi.stubEnv("ALLOW_MOCK_PAYMENTS", "true");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("verifies raw bytes, handles duplicate captured events once, and revokes on refund", async () => {
    const { order, store, POST } = await loadWebhook();
    const captured = JSON.stringify({ event: "payment.captured", payload: { payment: { entity: { id: "pay_webhook_route", order_id: "order_webhook_route" } } } });
    expect((await POST(webhookRequest(captured))).status).toBe(200);
    expect((await POST(webhookRequest(captured))).status).toBe(200);
    expect((await store.getOrderTokens(order.id))).toHaveLength(1);
    expect((await store.findOrderByRazorpayOrderId("order_webhook_route"))?.status).toBe("paid");

    const refund = JSON.stringify({ event: "refund.processed", payload: { refund: { entity: { order_id: "order_webhook_route" } } } });
    expect((await POST(webhookRequest(refund))).status).toBe(200);
    expect((await store.getOrderTokens(order.id))[0].revoked).toBe(true);
  });

  it("rejects an invalid raw-body signature", async () => {
    const { POST } = await loadWebhook();
    const response = await POST(new Request("http://localhost/api/webhooks/razorpay", { method: "POST", headers: { "X-Razorpay-Signature": "bad" }, body: "{}" }));
    expect(response.status).toBe(400);
  });
});
