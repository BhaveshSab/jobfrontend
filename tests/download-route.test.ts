import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { get } from "@vercel/blob";
import { GET } from "@/app/api/download/[token]/route";
import { claimDownload, createOrderRecord, fulfillOrderRecord, getCurrentRelease, getTokenDetails, refundOrder, resetMemoryStoreForTests } from "@/lib/store";
import { sha256 } from "@/lib/security";
import type { ReleaseRecord } from "@/lib/types";

vi.mock("@vercel/blob", () => ({ get: vi.fn() }));

const blobGet = vi.mocked(get);
const envKeys = ["RELEASE_STORAGE_MODE", "BLOB_READ_WRITE_TOKEN", "BLOB_STORE_ID", "VERCEL"] as const;
const originalEnv = new Map(envKeys.map((key) => [key, process.env[key]]));

async function makePaidOrder(id: string) {
  await createOrderRecord({ name: "Download Tester", email: "download@example.com", amountPaise: 39900, tier: "early_bird", releaseVersion: "v1.0.0", razorpayOrderId: id });
  const result = await fulfillOrderRecord({ razorpayOrderId: id, razorpayPaymentId: `pay_${id}` });
  if (!result.tokenRaw) throw new Error("Expected raw token");
  return result.tokenRaw;
}

function request(token: string) {
  return GET(new Request(`http://localhost/api/download/${token}`), { params: Promise.resolve({ token }) });
}

async function configureRelease(overrides: Partial<ReleaseRecord> = {}) {
  const release = await getCurrentRelease();
  if (!release) throw new Error("Expected a current release");
  Object.assign(release, { sha256Checksum: "test-checksum", sizeBytes: 3, ...overrides });
  return release;
}

function blobResult(body: string) {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(body));
      controller.close();
    },
  });
  return { statusCode: 200, stream, headers: new Headers(), blob: { size: body.length } } as any;
}

function restoreEnv() {
  for (const key of envKeys) {
    const value = originalEnv.get(key);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

describe("GET /api/download/[token]", () => {
  beforeEach(() => {
    resetMemoryStoreForTests();
    blobGet.mockReset();
    for (const key of envKeys) delete process.env[key];
    process.env.RELEASE_STORAGE_MODE = "local";
  });

  afterEach(() => {
    restoreEnv();
    blobGet.mockReset();
    vi.useRealTimers();
  });

  it("returns 404 for an invalid token", async () => {
    expect((await request("not-a-valid-token")).status).toBe(404);
  });

  it("returns 410 for an expired token", async () => {
    const raw = await makePaidOrder("order_expired_route");
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.now() + 49 * 60 * 60 * 1000));
    expect((await request(raw)).status).toBe(410);
  });

  it("returns 403 for a refunded/revoked token", async () => {
    const raw = await makePaidOrder("order_refunded_route");
    await refundOrder("order_refunded_route");
    expect((await request(raw)).status).toBe(403);
  });

  it("returns 429 after the token download limit is exhausted", async () => {
    const raw = await makePaidOrder("order_limit_route");
    const hash = sha256(raw);
    for (let index = 0; index < 3; index += 1) await claimDownload(hash);
    expect((await request(raw)).status).toBe(429);
  });

  it("streams a private Blob with attachment headers and preserves the guarded claim", async () => {
    process.env.RELEASE_STORAGE_MODE = "blob";
    process.env.VERCEL = "1";
    const raw = await makePaidOrder("order_blob_route");
    const release = await configureRelease();
    blobGet.mockResolvedValue(blobResult("blob zip"));

    const response = await request(raw);

    expect(response.status).toBe(200);
    expect(blobGet).toHaveBeenCalledWith(release.storageKey, { access: "private" });
    expect(response.headers.get("content-disposition")).toBe('attachment; filename="jobautomation-v1.0.0.zip"');
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("content-length")).toBe("8");
    expect(await response.text()).toBe("blob zip");
    expect((await getTokenDetails(sha256(raw)))?.token?.downloadCount).toBe(1);
  });

  it("keeps the local Blob token fallback server-side", async () => {
    process.env.RELEASE_STORAGE_MODE = "blob";
    process.env.BLOB_READ_WRITE_TOKEN = "local-test-token";
    const raw = await makePaidOrder("order_blob_local_route");
    const release = await configureRelease();
    blobGet.mockResolvedValue(blobResult("local blob"));

    const response = await request(raw);

    expect(response.status).toBe(200);
    expect(blobGet).toHaveBeenCalledWith(release.storageKey, { access: "private" });
    expect(await response.text()).toBe("local blob");
  });

  it("keeps streaming release files from private_releases in local mode", async () => {
    const raw = await makePaidOrder("order_local_route");
    const filename = `test-${randomUUID()}.zip`;
    const release = await configureRelease({ storageKey: filename });
    const filePath = path.resolve("private_releases", filename);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, "local zip");

    try {
      const response = await request(raw);
      expect(response.status).toBe(200);
      expect(response.headers.get("content-disposition")).toBe('attachment; filename="jobautomation-v1.0.0.zip"');
      expect(await response.text()).toBe("local zip");
      expect(blobGet).not.toHaveBeenCalled();
    } finally {
      await rm(filePath, { force: true });
    }
  });
});
