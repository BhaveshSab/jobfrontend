import Link from "next/link";
import { complianceLinks, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-mono text-sm font-semibold text-ink">{siteConfig.name}<span className="text-amber">_</span></Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">Local-first job discovery with automatic connection requests and reviewed email and referral DM drafts.</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Product</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-muted">
              <Link href="/#demo" className="hover:text-ink">Demo</Link>
              <Link href="/#features" className="hover:text-ink">Features</Link>
              <Link href="/#how-it-works" className="hover:text-ink">How it works</Link>
              <Link href="/#pricing" className="hover:text-ink">Pricing</Link>
              <Link href="/recover" className="hover:text-ink">Recover download</Link>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Support & legal</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-muted">
              {complianceLinks.map((link) => <Link key={link.href} href={link.href} className="hover:text-ink">{link.label}</Link>)}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <span>Local software · Gmail Drafts · Reply-safe follow-ups</span>
        </div>
      </div>
    </footer>
  );
}
