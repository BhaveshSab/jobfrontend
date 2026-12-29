import "server-only";

/** Server-only configuration. Never import this module from a client component. */
export const serverConfig = {
  privateUpdatesInviteUrl: process.env.PRIVATE_UPDATES_INVITE_URL || "",
  appBaseUrl: process.env.APP_BASE_URL || "http://localhost:3000",
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || "",
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || "",
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || "",
  adminSessionSecret: process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD_HASH || "",
  ipHashSalt: process.env.IP_HASH_SALT || "jobautomation-local-rate-limit",
};

export function getAppBaseUrl() {
  return serverConfig.appBaseUrl.replace(/\/$/, "");
}
