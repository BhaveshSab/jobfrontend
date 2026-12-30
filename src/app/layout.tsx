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

const description = `Telegram-controlled local outreach with Gmail Drafts, automatic local Chrome connection requests, reviewed referral DM drafts, and reply-safe follow-ups. One-time ${siteConfig.earlyBirdPrice}.`;
const socialTitle = `${siteConfig.name} — Run your own outreach pipeline · ${siteConfig.earlyBirdPrice}`;

export const metadata: Metadata = {
  title: { default: `${siteConfig.name} — Local job discovery & outreach pipeline · ${siteConfig.earlyBirdPrice}`, template: `%s · ${siteConfig.name}` },
  description,
  metadataBase: new URL(process.env.APP_BASE_URL || "http://localhost:3000"),
  openGraph: {
    title: socialTitle,
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: socialTitle,
    description,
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
