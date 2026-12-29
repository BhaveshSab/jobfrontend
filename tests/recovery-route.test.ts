import { beforeEach, describe, expect, it } from "vitest";
import { createOrderRecord, fulfillOrderRecord, resetMemoryStoreForTests } from "@/lib/store";
import { POST } from "@/app/api/recover/request/route";

function request(email: string, ip: string) {
  return new Request("http://localhost/api/recover/request", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify({ email }),
  });
}

describe("POST /api/recover/request", () => {
  beforeEach(() => resetMemoryStoreForTests());

  it("returns the same generic response for known and unknown emails", async () => {
    await createOrderRecord({ name: "Known Buyer", email: "known@example.com", amountPaise: 30000, tier: "early_bird", releaseVersion: "v1.0.0", razorpayOrderId: "order_known_recovery" });
    await fulfillOrderRecord({ razorpayOrderId: "order_known_recovery", razorpayPaymentId: "pay_known_recovery" });
    const known = await POST(request("known@example.com", "203.0.113.10"));
    const unknown = await POST(request("unknown@example.com", "203.0.113.11"));
    expect(known.status).toBe(200);
    expect(unknown.status).toBe(200);
    expect(await known.json()).toEqual(await unknown.json());
  });
});
