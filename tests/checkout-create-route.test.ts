import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/checkout/create-order/route";
import { resetMemoryStoreForTests } from "@/lib/store";

describe("POST /api/checkout/create-order", () => {
  beforeEach(() => resetMemoryStoreForTests());

  it("uses the server price even when the client sends a tampered amount", async () => {
    const response = await POST(new Request("http://localhost/api/checkout/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.80" },
      body: JSON.stringify({ name: "Tamper Tester", email: "tamper@example.com", amountPaise: 1, tier: "standard" }),
    }));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.amountPaise).toBe(39900);
    expect(data.mock).toBe(true);
  });
});
