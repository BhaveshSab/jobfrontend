import type { Metadata } from "next";
import Link from "next/link";
import { Check, Download, ExternalLink, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { serverConfig } from "@/config/server";
import { sha256 } from "@/lib/security";
import { findOrderById, getCurrentRelease, getTokenDetails } from "@/lib/store";
import { Countdown } from "@/components/countdown";
import { QuickstartChecklist } from "@/components/quickstart-checklist";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatInr } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Your download",
  robots: { index: false, follow: false, nocache: true },
  other: { "Referrer-Policy": "no-referrer" },
};

function param(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value || "";
}

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order?: string | string[]; token?: string | string[] }> }) {
  const { order: orderParam, token: tokenParam } = await searchParams;
  const orderId = param(orderParam);
  const rawToken = param(tokenParam);
  let details: Awaited<ReturnType<typeof getTokenDetails>> = null;
  let order = orderId ? await findOrderById(orderId).catch(() => null) : null;
  const release = await getCurrentRelease().catch(() => null);

  if (rawToken && orderId) {
    details = await getTokenDetails(sha256(rawToken)).catch(() => null);
    if (details && details.order.id !== orderId) details = null;
    order = details?.order || order;
  }

  const token = details?.token;
  const paid = Boolean(order && order.status === "paid" && (!rawToken || details));
  const expired = Boolean(token && token.expiresAt.getTime() <= Date.now());
  const revoked = Boolean(token?.revoked || order?.status === "refunded");
  const overLimit = Boolean(token && (token.downloadCount >= token.maxDownloads || (order && order.totalDownloads >= order.maxLifetimeDownloads)));
  const canDownload = Boolean(paid && token && !expired && !revoked && !overLimit && rawToken);
  const remaining = token && order ? Math.max(0, Math.min(token.maxDownloads - token.downloadCount, order.maxLifetimeDownloads - order.totalDownloads)) : 0;
  const privateInvite = paid && details ? serverConfig.privateUpdatesInviteUrl : "";

  return (
    <main className="min-h-screen bg-obsidian px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-mono text-sm font-semibold text-ink">{siteConfig.name}<span className="text-amber">_</span></Link>
          <Badge className="border-emerald/30 text-emerald"><ShieldCheck size={12} />private purchase page</Badge>
        </div>
        {!paid ? (
          <Card className="mx-auto mt-16 max-w-xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber/30 bg-amber/10 text-amber"><KeyRound size={21} /></div>
            <h1 className="mt-6 text-2xl font-semibold tracking-tight text-ink">This link needs a fresh token.</h1>
            <p className="mt-4 text-sm leading-7 text-muted">The download link is invalid, expired, revoked, or incomplete. Your payment is not affected. Recover a new link with your purchase email.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/recover" className="inline-flex h-11 items-center justify-center rounded-md bg-ink px-5 text-sm font-medium text-obsidian">Recover download link</Link><Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-md border border-line px-5 text-sm text-ink">Contact support</Link></div>
          </Card>
        ) : (
          <>
            <section className="mt-12">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald/30 bg-emerald/10 text-emerald"><Check size={19} /></span><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald">payment confirmed</p><h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-ink">You’re in. Download your copy.</h1></div></div>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">Your one-time payment for {siteConfig.name} is confirmed. Keep this page private—the link in the address bar can download the release.</p>
            </section>
            <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <Card className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">your release</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{release?.version || order?.releaseVersion || siteConfig.currentVersion}</h2></div><Badge className="text-[9px]">source zip</Badge></div>
                <dl className="mt-7 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-line pb-3"><dt className="text-muted">Order</dt><dd className="break-all text-right font-mono text-xs text-zinc-300">{order?.id}</dd></div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3"><dt className="text-muted">Paid amount</dt><dd className="font-mono text-zinc-300">{order ? formatInr(order.amountPaise) : "—"}</dd></div>
                  <div className="border-b border-line pb-3"><dt className="mb-2 text-muted">SHA-256 checksum</dt><dd className="break-all font-mono text-[11px] leading-5 text-zinc-300">{release?.sha256Checksum || "Checksum will appear when release metadata is configured."}</dd></div>
                </dl>
                <div className="mt-7">
                  {!token ? <div className="rounded-md border border-line bg-obsidian p-4 text-sm leading-6 text-zinc-300">Your original download link was emailed. If you closed the checkout tab, use recovery to get a fresh link.</div> : canDownload ? <a href={`/api/download/${encodeURIComponent(rawToken)}`} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-medium text-obsidian transition-colors hover:bg-zinc-200"><Download size={17} />Download {release?.version || siteConfig.currentVersion} zip</a> : <div className="rounded-md border border-amber/30 bg-amber/5 p-4 text-sm leading-6 text-zinc-300">{revoked ? "This download link was revoked. Request a fresh link through recovery." : expired ? "This download link expired. Request a fresh link through recovery." : overLimit ? "This purchase has reached its download limit. Contact support to request a reset." : "Your download is being prepared."}</div>}
                  {token && <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><Countdown expiresAt={token.expiresAt.toISOString()} /><span className="font-mono text-[10px] text-muted">{remaining} download{remaining === 1 ? "" : "s"} left</span></div>}
                </div>
              </Card>
              <div className="space-y-5">
                <Card className="p-6"><div className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-obsidian text-amber"><Mail size={16} /></div><h2 className="mt-4 text-lg font-semibold text-ink">Receipt & recovery</h2><p className="mt-2 text-sm leading-6 text-muted">A receipt and download link were sent to your purchase email. If it is missing, request a fresh code.</p><Link href="/recover" className="mt-5 inline-flex items-center gap-2 text-sm text-amber hover:text-yellow-300">Recover a lost link <ExternalLink size={13} /></Link></Card>
                <Card className="p-6"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">private updates</p><h2 className="mt-3 text-lg font-semibold text-ink">v1.x bugfix channel</h2>{privateInvite ? <a href={privateInvite} target="_blank" rel="noreferrer noopener" className="mt-4 inline-flex items-center gap-2 text-sm text-amber hover:text-yellow-300">Open private updates invite <ExternalLink size={13} /></a> : <p className="mt-3 text-sm leading-6 text-muted">Your private updates invite is included with paid v1.x bugfix access. It is not published on the public site.</p>}</Card>
              </div>
            </div>
            <Card className="mt-5 p-6 sm:p-7"><QuickstartChecklist /></Card>
            <p className="mt-6 text-center font-mono text-[10px] leading-5 text-zinc-600">Single-user license · Do not forward this page or download link · Support: <Link href="/contact" className="text-amber hover:text-yellow-300">Contact support</Link></p>
          </>
        )}
      </div>
    </main>
  );
}
