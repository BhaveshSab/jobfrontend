/**
 * Public brand configuration. This module is safe to import from client components.
 * Private values (including PRIVATE_UPDATES_INVITE_URL and all secrets) live in
 * src/config/server.ts and are only read by server components/route handlers.
 */
export const siteConfig = {
  name: "jobautomation",
  creator: "Bhavesh Sabnani",
  portfolio: "https://bhaveshsabnani.tech",
  github: "https://github.com/BhaveshSab",
  earlyBirdPrice: "₹399",
  earlyBirdPricePaise: 39900,
  standardPrice: "₹499",
  standardPricePaise: 49900,
  earlyBirdCap: 50,
  currentVersion: "v1.0.0",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@bhaveshsabnani.tech",
  topmateUrl: process.env.NEXT_PUBLIC_TOPMATE_URL || "",
  demoVideoUrl: process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || "/videos/jobauto-tour.mp4",
  checkoutMode: (process.env.NEXT_PUBLIC_CHECKOUT_MODE === "topmate" ? "topmate" : "razorpay") as
    | "razorpay"
    | "topmate",
} as const;

export const complianceLinks = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/refund-policy", label: "Refunds" },
  { href: "/shipping-delivery", label: "Delivery" },
  { href: "/contact", label: "Contact" },
] as const;
