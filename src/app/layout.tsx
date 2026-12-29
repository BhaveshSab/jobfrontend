import type { Metadata, Viewport } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { default: `${siteConfig.name} — Local job discovery & outreach pipeline`, template: `%s · ${siteConfig.name}` },
  description: "Telegram-controlled local outreach with Gmail Drafts, visible-browser autofill, paced referrals, and reply-safe follow-ups. One-time ₹300.",
  metadataBase: new URL(process.env.APP_BASE_URL || "http://localhost:3000"),
  openGraph: {
    title: `${siteConfig.name} — Run your own outreach pipeline`,
    description: "Telegram link drops, Gmail drafts, visible-browser autofill, local referrals, and reply-safe follow-ups. Built for your laptop.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
