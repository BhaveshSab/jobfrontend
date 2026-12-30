"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig, TELEGRAM_GROUP_URL } from "@/config/site";
import { CheckoutButton } from "@/components/checkout-button";

const links = [
  { href: "/#demo", label: "Demo" },
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#comparison", label: "Comparison" },
  { href: "/#setup", label: "Setup" },
  { href: "/#faq", label: "FAQ" },
];

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  );
}

function TelegramLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href={TELEGRAM_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
      aria-label="Join the Telegram community to ask questions"
    >
      <TelegramIcon />
      <span>Community</span>
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="jobautomation home" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber/60 bg-amber/10 font-mono text-xs font-bold text-amber transition-colors group-hover:bg-amber group-hover:text-obsidian">ja</span>
          <span className="font-mono text-sm font-semibold tracking-[-0.04em] text-ink">{siteConfig.name}<span className="text-amber">_</span></span>
        </Link>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-[13px] text-muted transition-colors hover:text-ink">{link.label}</Link>)}
          <TelegramLink className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink" />
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <CheckoutButton compact className="h-9 px-3 text-xs" />
        </div>
        <button className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && <div className="border-t border-line bg-obsidian px-5 py-5 lg:hidden">
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm text-muted hover:bg-surface hover:text-ink">{link.label}</Link>)}
          <TelegramLink onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-md px-3 py-3 text-sm text-muted hover:bg-surface hover:text-ink" />
          <div className="mt-3 px-1"><CheckoutButton className="w-full" onNavigate={() => setOpen(false)} /></div>
        </nav>
      </div>}
    </header>
  );
}
