import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHmac } from "node:crypto";

async function loadRoute() {
  const store = await import("@/lib/store");
  store.resetMemoryStoreForTests();
  const order = await store.createOrderRecord({
    name: "Route Tester",
    email: "route@example.com",
    amountPaise: 39900,
    tier: "early_bird",
    releaseVersion: "v1.0.0",
    razorpayOrderId: "order_real_route",
  });
  const { POST } = await import("@/app/api/checkout/verify/route");
  return { order, POST };
}

function request(signature: string) {
  return new Request("http://localhost/api/checkout/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `198.51.100.${Math.floor(Math.random() * 200)}` },
    body: JSON.stringify({ razorpayOrderId: "order_real_route", razorpayPaymentId: "pay_real_route", razorpaySignature: signature }),
  });
}

describe("POST /api/checkout/verify", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("RAZORPAY_KEY_ID", "rzp_test_route");
    vi.stubEnv("RAZORPAY_KEY_SECRET", "route-secret");
    vi.stubEnv("ALLOW_MOCK_PAYMENTS", "true");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("accepts a valid HMAC signature and returns a gated success URL", async () => {
    const { POST } = await loadRoute();
    const signature = createHmac("sha256", "route-secret").update("order_real_route|pay_real_route").digest("hex");
    const response = await POST(request(signature));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.redirectUrl).toContain("/success?order=");
    expect(data.redirectUrl).toContain("token=");
  });

  it("rejects a tampered signature", async () => {
    const { POST } = await loadRoute();
    const response = await POST(request("0".repeat(64)));
    expect(response.status).toBe(400);
  });
});
