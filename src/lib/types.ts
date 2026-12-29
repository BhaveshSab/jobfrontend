export type OrderStatus = "created" | "paid" | "failed" | "refunded";
export type OrderTier = "early_bird" | "standard";

export interface OrderRecord {
  id: string;
  email: string;
  name: string;
  amountPaise: number;
  currency: "INR";
  tier: OrderTier;
  releaseVersion: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  status: OrderStatus;
  buyerIpHash: string | null;
  totalDownloads: number;
  maxLifetimeDownloads: number;
  createdAt: Date;
  paidAt: Date | null;
}

export interface DownloadTokenRecord {
  id: string;
  orderId: string;
  tokenHash: string;
  expiresAt: Date;
  downloadCount: number;
  maxDownloads: number;
  revoked: boolean;
  lastDownloadedAt: Date | null;
  createdAt: Date;
}

export interface ResendOtpRecord {
  id: string;
  orderId: string;
  codeHash: string;
  expiresAt: Date;
  attempts: number;
  consumed: boolean;
  createdAt: Date;
}

export interface ReleaseRecord {
  id: string;
  version: string;
  storageKey: string;
  sha256Checksum: string;
  sizeBytes: number;
  changelog: string;
  isCurrent: boolean;
  createdAt: Date;
}

export interface PricingInfo {
  amountPaise: number;
  tier: OrderTier;
  slotsRemaining: number;
  paidEarlyBirdCount: number;
  releaseVersion: string;
}

export interface FulfillmentResult {
  order: OrderRecord;
  created: boolean;
  tokenRaw: string | null;
}
