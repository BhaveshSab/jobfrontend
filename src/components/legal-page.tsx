import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export function LegalPage({ eyebrow, title, updated = "December 29, 2026", children }: { eyebrow: string; title: string; updated?: string; children: ReactNode }) {
  return <main className="bg-obsidian px-5 py-12 sm:px-8 sm:py-16"><article className="mx-auto max-w-3xl"><Link href="/" className="inline-flex items-center gap-2 font-mono text-[11px] text-muted hover:text-ink"><ArrowLeft size={13} />Back to {siteConfig.name}</Link><header className="mt-10 border-b border-line pb-8"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">{eyebrow}</p><h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">{title}</h1><p className="mt-4 font-mono text-[11px] text-zinc-500">Last updated: {updated}</p></header><div className="legal-content mt-8 space-y-8 text-sm leading-7 text-muted sm:text-base sm:leading-8">{children}</div><footer className="mt-12 border-t border-line pt-6 text-sm text-zinc-500">Questions? <Link href="/contact" className="text-amber hover:text-yellow-300">Contact support</Link> or email <a href={`mailto:${siteConfig.supportEmail}`} className="break-all text-zinc-300 hover:text-ink">{siteConfig.supportEmail}</a>.</footer></article></main>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className="mb-3 text-lg font-semibold tracking-tight text-ink sm:text-xl">{title}</h2><div className="space-y-3">{children}</div></section>;
}
