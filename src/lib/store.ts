import { createId } from "@paralleldrive/cuid2";
import { getPrisma, isDatabaseConfigured } from "@/lib/db";
import { siteConfig } from "@/config/site";
import { newDownloadToken, newOtpCode, sha256 } from "@/lib/security";
import { pricingWithRelease } from "@/lib/pricing";
import { canAttemptOtp, DownloadError, evaluateDownload } from "@/lib/download-policy";
import type {
  DownloadTokenRecord,
  FulfillmentResult,
  OrderRecord,
  OrderTier,
  PricingInfo,
  ReleaseRecord,
  ResendOtpRecord,
} from "@/lib/types";

const DAY_MS = 24 * 60 * 60 * 1000;
const TOKEN_TTL_MS = 48 * 60 * 60 * 1000;
const OTP_TTL_MS = 15 * 60 * 1000;

type MemoryState = {
  orders: Map<string, OrderRecord>;
  tokens: Map<string, DownloadTokenRecord>;
  otps: Map<string, ResendOtpRecord>;
  releases: Map<string, ReleaseRecord>;
};

const globalForMemory = globalThis as unknown as { jobautomationMemory?: MemoryState };

function makeMemoryState(): MemoryState {
  const now = new Date();
  const release: ReleaseRecord = {
    id: "release_local_v1_0_0",
    version: siteConfig.currentVersion,
    storageKey: `jobautomation-${siteConfig.currentVersion}.zip`,
    sha256Checksum: "",
    sizeBytes: 0,
    changelog: "Local preview metadata. Add a private release artifact before accepting live orders.",
    isCurrent: true,
    createdAt: now,
  };
  return {
    orders: new Map(),
    tokens: new Map(),
    otps: new Map(),
    releases: new Map([[release.id, release]]),
  };
}

function memory() {
  if (!globalForMemory.jobautomationMemory) globalForMemory.jobautomationMemory = makeMemoryState();
  return globalForMemory.jobautomationMemory;
}

/** Test-only reset; never called by application routes. */
export function resetMemoryStoreForTests() {
  globalForMemory.jobautomationMemory = makeMemoryState();
}

export class StoreError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function orderFromPrisma(value: any): OrderRecord {
  return { ...value } as OrderRecord;
}
function tokenFromPrisma(value: any): DownloadTokenRecord {
  return { ...value } as DownloadTokenRecord;
}
function otpFromPrisma(value: any): ResendOtpRecord {
  return { ...value } as ResendOtpRecord;
}
function releaseFromPrisma(value: any): ReleaseRecord {
  return { ...value } as ReleaseRecord;
}

export async function getPaidEarlyBirdCount() {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    return db.order.count({ where: { status: "paid", tier: "early_bird" } });
  }
  return [...memory().orders.values()].filter((order) => order.status === "paid" && order.tier === "early_bird").length;
}

export async function getCurrentRelease(): Promise<ReleaseRecord | null> {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const release = await db.release.findFirst({ where: { isCurrent: true }, orderBy: { createdAt: "desc" } });
    if (release) return releaseFromPrisma(release);
    const fallback = await db.release.findFirst({ orderBy: { createdAt: "desc" } });
    return fallback ? releaseFromPrisma(fallback) : null;
  }
  return [...memory().releases.values()].find((release) => release.isCurrent) || [...memory().releases.values()][0] || null;
}

/** Public pricing tolerates a missing/unreachable DB during builds and previews. */
export async function getPricingInfo(): Promise<PricingInfo> {
  let count = 0;
  let releaseVersion: string = siteConfig.currentVersion;
  try {
    count = await getPaidEarlyBirdCount();
    const release = await getCurrentRelease();
    releaseVersion = release?.version || siteConfig.currentVersion;
  } catch {
    // The in-memory adapter is a safe build/preview fallback, not a live order store.
    count = [...memory().orders.values()].filter((order) => order.status === "paid" && order.tier === "early_bird").length;
  }
  return pricingWithRelease(count, releaseVersion);
}

export async function createOrderRecord(input: {
  name: string;
  email: string;
  amountPaise: number;
  tier: OrderTier;
  releaseVersion: string;
  razorpayOrderId: string;
  buyerIpHash?: string | null;
}) {
  const data = {
    name: input.name,
    email: input.email.toLowerCase(),
    amountPaise: input.amountPaise,
    currency: "INR",
    tier: input.tier,
    releaseVersion: input.releaseVersion,
    razorpayOrderId: input.razorpayOrderId,
    buyerIpHash: input.buyerIpHash || null,
  };
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    return orderFromPrisma(await db.order.create({ data }));
  }
  const order: OrderRecord = {
    ...data,
    id: createId(),
    razorpayPaymentId: null,
    status: "created",
    totalDownloads: 0,
    maxLifetimeDownloads: 5,
    createdAt: new Date(),
    paidAt: null,
  } as OrderRecord;
  memory().orders.set(order.id, order);
  return order;
}

export async function findOrderByRazorpayOrderId(razorpayOrderId: string) {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const order = await db.order.findUnique({ where: { razorpayOrderId } });
    return order ? orderFromPrisma(order) : null;
  }
  return [...memory().orders.values()].find((order) => order.razorpayOrderId === razorpayOrderId) || null;
}

export async function findOrderById(id: string) {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const order = await db.order.findUnique({ where: { id } });
    return order ? orderFromPrisma(order) : null;
  }
  return memory().orders.get(id) || null;
}

export async function findLatestPaidOrderByEmail(email: string) {
  const normalized = email.toLowerCase();
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const order = await db.order.findFirst({
      where: { email: normalized, status: "paid" },
      orderBy: { createdAt: "desc" },
    });
    return order ? orderFromPrisma(order) : null;
  }
  return (
    [...memory().orders.values()]
      .filter((order) => order.email === normalized && order.status === "paid")
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0] || null
  );
}

function mintTokenRecord(orderId: string): { record: DownloadTokenRecord; raw: string } {
  const generated = newDownloadToken();
  const record: DownloadTokenRecord = {
    id: createId(),
    orderId,
    tokenHash: generated.hash,
    expiresAt: new Date(Date.now() + TOKEN_TTL_MS),
    downloadCount: 0,
    maxDownloads: 3,
    revoked: false,
    lastDownloadedAt: null,
    createdAt: new Date(),
  };
  return { record, raw: generated.raw };
}

/** Atomically marks an order paid once and creates its first download token. */
export async function fulfillOrderRecord(input: {
  razorpayOrderId: string;
  razorpayPaymentId?: string | null;
}): Promise<FulfillmentResult> {
  if (!isDatabaseConfigured()) {
    const state = memory();
    const existing = [...state.orders.values()].find((order) => order.razorpayOrderId === input.razorpayOrderId);
    if (!existing) throw new StoreError(404, "Order not found");
    if (existing.status === "refunded") throw new StoreError(409, "Refunded orders cannot be fulfilled");
    if (existing.status === "paid") {
      if (input.razorpayPaymentId && !existing.razorpayPaymentId) {
        existing.razorpayPaymentId = input.razorpayPaymentId;
      }
      return { order: existing, created: false, tokenRaw: null };
    }
    const minted = mintTokenRecord(existing.id);
    const order: OrderRecord = {
      ...existing,
      status: "paid",
      razorpayPaymentId: input.razorpayPaymentId || existing.razorpayPaymentId,
      paidAt: existing.paidAt || new Date(),
    };
    state.orders.set(order.id, order);
    state.tokens.set(minted.record.id, minted.record);
    return { order, created: true, tokenRaw: minted.raw };
  }

  const db = await getPrisma();
  return db.$transaction(async (tx: any) => {
    const found = await tx.order.findUnique({ where: { razorpayOrderId: input.razorpayOrderId } });
    if (!found) throw new StoreError(404, "Order not found");
    if (found.status === "refunded") throw new StoreError(409, "Refunded orders cannot be fulfilled");
    if (found.status === "paid") {
      if (input.razorpayPaymentId && !found.razorpayPaymentId) {
        const updated = await tx.order.update({
          where: { id: found.id },
          data: { razorpayPaymentId: input.razorpayPaymentId },
        });
        return { order: orderFromPrisma(updated), created: false, tokenRaw: null };
      }
      return { order: orderFromPrisma(found), created: false, tokenRaw: null };
    }
    const minted = mintTokenRecord(found.id);
    const updated = await tx.order.update({
      where: { id: found.id },
      data: {
        status: "paid",
        razorpayPaymentId: input.razorpayPaymentId || found.razorpayPaymentId,
        paidAt: found.paidAt || new Date(),
      },
    });
    await tx.downloadToken.create({ data: minted.record });
    return { order: orderFromPrisma(updated), created: true, tokenRaw: minted.raw };
  });
}

/** Issues a new token for an already-paid order without exposing the raw token in storage. */
export async function issueTokenForOrder(orderId: string) {
  if (!isDatabaseConfigured()) {
    const order = memory().orders.get(orderId);
    if (!order || order.status !== "paid") throw new StoreError(404, "Paid order not found");
    if (order.totalDownloads >= order.maxLifetimeDownloads) {
      throw new DownloadError(429, "This purchase has reached its download limit.");
    }
    const minted = mintTokenRecord(order.id);
    memory().tokens.set(minted.record.id, minted.record);
    return { order, tokenRaw: minted.raw };
  }
  const db = await getPrisma();
  return db.$transaction(async (tx: any) => {
    const order = await tx.order.findUnique({ where: { id: orderId } });
    if (!order || order.status !== "paid") throw new StoreError(404, "Paid order not found");
    if (order.totalDownloads >= order.maxLifetimeDownloads) {
      throw new DownloadError(429, "This purchase has reached its download limit.");
    }
    const minted = mintTokenRecord(order.id);
    await tx.downloadToken.create({ data: minted.record });
    return { order: orderFromPrisma(order), tokenRaw: minted.raw };
  });
}

export async function getOrderTokens(orderId: string): Promise<DownloadTokenRecord[]> {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const tokens = await db.downloadToken.findMany({ where: { orderId }, orderBy: { createdAt: "asc" } });
    return tokens.map(tokenFromPrisma);
  }
  return [...memory().tokens.values()].filter((token) => token.orderId === orderId);
}

export async function getTokenDetails(tokenHash: string) {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const token = await db.downloadToken.findUnique({ where: { tokenHash }, include: { order: true } });
    if (!token) return null;
    return { token: tokenFromPrisma(token), order: orderFromPrisma(token.order) };
  }
  const token = [...memory().tokens.values()].find((item) => item.tokenHash === tokenHash);
  if (!token) return null;
  const order = memory().orders.get(token.orderId);
  return order ? { token, order } : null;
}

/** Guards both counters in one transaction; concurrent requests cannot bypass limits. */
export async function claimDownload(tokenHash: string, now = new Date()) {
  if (!isDatabaseConfigured()) {
    // No await between validation and mutation makes the in-memory claim atomic
    // within a Node.js process. Prisma uses conditional updates for live deployments.
    const token = [...memory().tokens.values()].find((item) => item.tokenHash === tokenHash);
    const order = token ? memory().orders.get(token.orderId) : null;
    evaluateDownload(token || null, order || null, now);
    const updatedToken: DownloadTokenRecord = {
      ...token!,
      downloadCount: token!.downloadCount + 1,
      lastDownloadedAt: now,
    };
    const updatedOrder: OrderRecord = { ...order!, totalDownloads: order!.totalDownloads + 1 };
    memory().tokens.set(updatedToken.id, updatedToken);
    memory().orders.set(updatedOrder.id, updatedOrder);
    return { token: updatedToken, order: updatedOrder };
  }

  const db = await getPrisma();
  return db.$transaction(async (tx: any) => {
    const found = await tx.downloadToken.findUnique({ where: { tokenHash }, include: { order: true } });
    const token = found ? tokenFromPrisma(found) : null;
    const order = found ? orderFromPrisma(found.order) : null;
    evaluateDownload(token, order, now);

    const orderClaim = await tx.order.updateMany({
      where: { id: order!.id, status: "paid", totalDownloads: { lt: order!.maxLifetimeDownloads } },
      data: { totalDownloads: { increment: 1 } },
    });
    if (orderClaim.count !== 1) throw new DownloadError(429, "Download limit reached");

    const tokenClaim = await tx.downloadToken.updateMany({
      where: {
        id: token!.id,
        revoked: false,
        expiresAt: { gt: now },
        downloadCount: { lt: token!.maxDownloads },
      },
      data: { downloadCount: { increment: 1 }, lastDownloadedAt: now },
    });
    if (tokenClaim.count !== 1) throw new DownloadError(429, "Download limit reached");

    const updatedOrder = await tx.order.findUnique({ where: { id: order!.id } });
    const updatedToken = await tx.downloadToken.findUnique({ where: { id: token!.id } });
    return { token: tokenFromPrisma(updatedToken), order: orderFromPrisma(updatedOrder) };
  });
}

export async function refundOrder(razorpayOrderId: string) {
  if (!isDatabaseConfigured()) {
    const order = [...memory().orders.values()].find((item) => item.razorpayOrderId === razorpayOrderId);
    if (!order) return false;
    memory().orders.set(order.id, { ...order, status: "refunded" });
    for (const token of memory().tokens.values()) {
      if (token.orderId === order.id) memory().tokens.set(token.id, { ...token, revoked: true });
    }
    return true;
  }
  const db = await getPrisma();
  return db.$transaction(async (tx: any) => {
    const order = await tx.order.findUnique({ where: { razorpayOrderId } });
    if (!order) return false;
    await tx.order.update({ where: { id: order.id }, data: { status: "refunded" } });
    await tx.downloadToken.updateMany({ where: { orderId: order.id }, data: { revoked: true } });
    return true;
  });
}

export async function createRecoveryOtp(email: string) {
  const order = await findLatestPaidOrderByEmail(email);
  if (!order) return null;
  const code = newOtpCode();
  const record: ResendOtpRecord = {
    id: createId(),
    orderId: order.id,
    codeHash: sha256(code),
    expiresAt: new Date(Date.now() + OTP_TTL_MS),
    attempts: 0,
    consumed: false,
    createdAt: new Date(),
  };
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    await db.$transaction(async (tx: any) => {
      await tx.resendOtp.updateMany({ where: { orderId: order.id, consumed: false }, data: { consumed: true } });
      await tx.resendOtp.create({ data: record });
    });
  } else {
    for (const otp of memory().otps.values()) {
      if (otp.orderId === order.id && !otp.consumed) memory().otps.set(otp.id, { ...otp, consumed: true });
    }
    memory().otps.set(record.id, record);
  }
  return { order, code };
}

/** Verifies and consumes an OTP. Wrong attempts are persisted without revealing account existence. */
export async function verifyRecoveryOtp(email: string, code: string) {
  const order = await findLatestPaidOrderByEmail(email);
  if (!order) return null;
  let otp: ResendOtpRecord | null = null;
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const found = await db.resendOtp.findFirst({
      where: { orderId: order.id, consumed: false },
      orderBy: { createdAt: "desc" },
    });
    otp = found ? otpFromPrisma(found) : null;
    if (!otp || !canAttemptOtp(otp)) return null;
    if (otp.codeHash !== sha256(code)) {
      await db.resendOtp.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
      return null;
    }
    await db.resendOtp.update({ where: { id: otp.id }, data: { consumed: true } });
    return { order, otp };
  }
  otp = [...memory().otps.values()]
    .filter((item) => item.orderId === order.id && !item.consumed)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0] || null;
  if (!otp || !canAttemptOtp(otp)) return null;
  if (otp.codeHash !== sha256(code)) {
    memory().otps.set(otp.id, { ...otp, attempts: otp.attempts + 1 });
    return null;
  }
  memory().otps.set(otp.id, { ...otp, consumed: true });
  return { order, otp };
}

export async function getAdminStats() {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    const [paidOrders, earlyBirdCount, currentRelease] = await Promise.all([
      db.order.findMany({ where: { status: "paid" }, orderBy: { createdAt: "desc" } }),
      db.order.count({ where: { status: "paid", tier: "early_bird" } }),
      getCurrentRelease(),
    ]);
    const orders = paidOrders.map((order: any) => ({
      ...orderFromPrisma(order),
      downloads: order.downloadTokens ? order.downloadTokens.length : undefined,
    }));
    return {
      paidCount: orders.length,
      earlyBirdCount,
      slotsRemaining: Math.max(0, siteConfig.earlyBirdCap - earlyBirdCount),
      grossRevenuePaise: orders.reduce((sum: number, order: OrderRecord) => sum + order.amountPaise, 0),
      orders: orders.map((order: OrderRecord) => ({
        id: order.id,
        name: order.name,
        email: order.email,
        amountPaise: order.amountPaise,
        tier: order.tier,
        status: order.status,
        totalDownloads: order.totalDownloads,
        maxLifetimeDownloads: order.maxLifetimeDownloads,
        createdAt: order.createdAt,
      })),
      release: currentRelease,
    };
  }
  const orders = [...memory().orders.values()].filter((order) => order.status === "paid");
  const earlyBirdCount = orders.filter((order) => order.tier === "early_bird").length;
  return {
    paidCount: orders.length,
    earlyBirdCount,
    slotsRemaining: Math.max(0, siteConfig.earlyBirdCap - earlyBirdCount),
    grossRevenuePaise: orders.reduce((sum, order) => sum + order.amountPaise, 0),
    orders: orders
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map((order) => ({
        id: order.id,
        name: order.name,
        email: order.email,
        amountPaise: order.amountPaise,
        tier: order.tier,
        status: order.status,
        totalDownloads: order.totalDownloads,
        maxLifetimeDownloads: order.maxLifetimeDownloads,
        createdAt: order.createdAt,
      })),
    release: await getCurrentRelease(),
  };
}

export async function resetOrderDownloads(orderId: string) {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    return db.$transaction(async (tx: any) => {
      const existing = await tx.order.findUnique({ where: { id: orderId } });
      if (!existing) throw new StoreError(404, "Order not found");
      if (existing.status !== "paid") throw new StoreError(409, "Only paid orders can be reset");
      const order = await tx.order.update({ where: { id: orderId }, data: { totalDownloads: 0 } });
      await tx.downloadToken.updateMany({ where: { orderId }, data: { downloadCount: 0, revoked: false } });
      return orderFromPrisma(order);
    });
  }
  const order = memory().orders.get(orderId);
  if (!order) throw new StoreError(404, "Order not found");
  if (order.status !== "paid") throw new StoreError(409, "Only paid orders can be reset");
  memory().orders.set(orderId, { ...order, totalDownloads: 0 });
  for (const token of memory().tokens.values()) {
    if (token.orderId === orderId) memory().tokens.set(token.id, { ...token, downloadCount: 0, revoked: false });
  }
  return { ...order, totalDownloads: 0 };
}

export async function setCurrentRelease(version: string) {
  if (isDatabaseConfigured()) {
    const db = await getPrisma();
    return db.$transaction(async (tx: any) => {
      const release = await tx.release.findUnique({ where: { version } });
      if (!release) throw new StoreError(404, "Release not found");
      await tx.release.updateMany({ data: { isCurrent: false } });
      const updated = await tx.release.update({ where: { id: release.id }, data: { isCurrent: true } });
      return releaseFromPrisma(updated);
    });
  }
  const release = [...memory().releases.values()].find((item) => item.version === version);
  if (!release) throw new StoreError(404, "Release not found");
  for (const item of memory().releases.values()) {
    memory().releases.set(item.id, { ...item, isCurrent: item.version === version });
  }
  return { ...release, isCurrent: true };
}

export const downloadTokenTtlMs = TOKEN_TTL_MS;
export const dayMs = DAY_MS;
