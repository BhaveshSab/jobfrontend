import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { RecoverForm } from "@/components/recover-form";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Recover download", robots: { index: false, follow: false } };

export default function RecoverPage() {
  return <main className="min-h-screen bg-obsidian px-5 py-12 sm:px-8 sm:py-16"><div className="mx-auto max-w-md"><Link href="/" className="inline-flex items-center gap-2 font-mono text-[11px] text-muted hover:text-ink"><ArrowLeft size={13} />Back to {siteConfig.name}</Link><div className="mt-10"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">buyer recovery</p><h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">Get a fresh download link.</h1><p className="mt-4 text-sm leading-7 text-muted">Enter the email used at checkout. We will send a one-time code if a paid purchase exists.</p></div><Card className="mt-8 p-6 sm:p-7"><RecoverForm /></Card><div className="mt-6 flex gap-3 text-xs leading-6 text-zinc-500"><ShieldCheck size={16} className="mt-1 shrink-0 text-emerald" /><p>Responses are intentionally generic to prevent email enumeration. Codes and download tokens are stored only as hashes.</p></div><p className="mt-8 text-center text-xs text-zinc-500">Still stuck? <Link href="/contact" className="text-amber hover:text-yellow-300">Contact support</Link> · {siteConfig.supportEmail}</p></div></main>;
}
