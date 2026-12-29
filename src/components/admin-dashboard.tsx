"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { formatInr } from "@/lib/utils";
import { RefreshCw, Send, RotateCcw, LogOut, CheckCircle2 } from "lucide-react";

export type AdminOrder = {
  id: string;
  name: string;
  email: string;
  amountPaise: number;
  tier: string;
  status: string;
  totalDownloads: number;
  maxLifetimeDownloads: number;
  createdAt: string;
};

export function AdminDashboard({ orders, paidCount, grossRevenuePaise, slotsRemaining, releaseVersion }: {
  orders: AdminOrder[];
  paidCount: number;
  grossRevenuePaise: number;
  slotsRemaining: number;
  releaseVersion: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [releaseInput, setReleaseInput] = useState(releaseVersion);
  useEffect(() => setReleaseInput(releaseVersion), [releaseVersion]);

  async function action(kind: "reset" | "resend", id: string) {
    setBusy(`${kind}:${id}`);
    setMessage("");
    const response = await fetch(`/api/admin/orders/${id}/${kind}`, { method: "POST" });
    const data = await response.json().catch(() => null);
    setMessage(data?.error || data?.message || (response.ok ? "Done." : "Action failed."));
    setBusy("");
    if (response.ok) router.refresh();
  }

  async function markRelease() {
    setBusy("release");
    setMessage("");
    const response = await fetch("/api/admin/release/current", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: releaseInput }),
    });
    const data = await response.json().catch(() => null);
    setMessage(data?.error || (response.ok ? `Current release set to ${releaseInput}.` : "Action failed."));
    setBusy("");
    if (response.ok) router.refresh();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-amber">Protected console</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Orders & releases</h1></div>
        <div className="flex gap-2"><Button variant="secondary" size="sm" onClick={() => router.refresh()}><RefreshCw size={14} />Refresh</Button><Button variant="ghost" size="sm" onClick={logout}><LogOut size={14} />Sign out</Button></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-5"><p className="font-mono text-xs text-muted">PAID ORDERS</p><p className="mt-2 font-mono text-3xl text-ink">{paidCount}</p></Card>
        <Card className="p-5"><p className="font-mono text-xs text-muted">GROSS REVENUE</p><p className="mt-2 font-mono text-3xl text-emerald">{formatInr(grossRevenuePaise)}</p></Card>
        <Card className="p-5"><p className="font-mono text-xs text-muted">EARLY-BIRD SLOTS LEFT</p><p className="mt-2 font-mono text-3xl text-amber">{slotsRemaining}</p></Card>
      </div>
      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-xs text-muted">CURRENT RELEASE</p><p className="mt-2 font-mono text-lg text-ink">{releaseVersion || "No release configured"}</p></div><div className="flex gap-2"><Input value={releaseInput} onChange={(event) => setReleaseInput(event.target.value)} className="h-9 w-36 font-mono text-xs" aria-label="Release version" /><Button size="sm" variant="secondary" disabled={busy === "release" || !releaseInput} onClick={markRelease}><CheckCircle2 size={14} />Mark current</Button></div></div>
      </Card>
      {message && <p className="rounded-md border border-line bg-surface p-3 text-sm text-muted" role="status">{message}</p>}
      <Card className="overflow-hidden">
        <div className="border-b border-line p-5"><h2 className="font-medium">Paid orders</h2><p className="mt-1 text-sm text-muted">Download usage and fulfillment actions.</p></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-muted"><tr><th className="px-5 py-3">Buyer</th><th className="px-5 py-3">Tier</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Downloads</th><th className="px-5 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-line">
              {orders.map((order) => <tr key={order.id}><td className="px-5 py-4"><p className="text-ink">{order.name}</p><p className="mt-1 text-xs text-muted">{order.email}</p></td><td className="px-5 py-4 font-mono text-xs text-amber">{order.tier}</td><td className="px-5 py-4 font-mono">{formatInr(order.amountPaise)}</td><td className="px-5 py-4 font-mono text-muted">{order.totalDownloads} / {order.maxLifetimeDownloads}</td><td className="px-5 py-4"><div className="flex gap-2"><Button size="sm" variant="secondary" disabled={busy === `reset:${order.id}`} onClick={() => action("reset", order.id)}><RotateCcw size={13} />Reset limit</Button><Button size="sm" variant="ghost" disabled={busy === `resend:${order.id}`} onClick={() => action("resend", order.id)}><Send size={13} />Resend</Button></div></td></tr>)}
              {orders.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-muted">No paid orders yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
