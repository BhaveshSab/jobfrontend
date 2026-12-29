"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, CreditCard, Loader2, X } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { formatInr } from "@/lib/utils";
import { usePricing } from "@/components/live-pricing";

type CheckoutOrder = {
  orderId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  keyId: string;
  mock: boolean;
  mockEnabled: boolean;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpay() {
  return new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Checkout unavailable")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Checkout unavailable"));
    document.body.appendChild(script);
  });
}

export function CheckoutButton({ compact = false, className, onNavigate, ...props }: ButtonProps & { compact?: boolean; onNavigate?: () => void }) {
  const pricing = usePricing();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const price = formatInr(pricing.amountPaise);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function startCheckout() {
    setError("");
    if (siteConfig.checkoutMode === "topmate") {
      if (siteConfig.topmateUrl) {
        window.location.assign(siteConfig.topmateUrl);
      } else {
        setOpen(true);
        setError("Topmate URL is not configured. Add NEXT_PUBLIC_TOPMATE_URL or switch checkout mode to razorpay.");
      }
      return;
    }
    setOrder(null);
    setOpen(true);
    onNavigate?.();
  }

  async function verifyPayment(response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature?: string }) {
    setLoading(true);
    setError("");
    try {
      const result = await fetch("/api/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature,
        }),
      });
      const data = await result.json();
      if (!result.ok) throw new Error(data.error || "Payment verification failed");
      window.location.assign(data.redirectUrl);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Payment verification failed. Use /recover if you were charged.");
      setLoading(false);
    }
  }

  async function openRazorpay(checkout: CheckoutOrder) {
    try {
      await loadRazorpay();
      if (!window.Razorpay) throw new Error("Razorpay Checkout could not load");
      const razorpay = new window.Razorpay({
        key: checkout.keyId,
        amount: checkout.amountPaise,
        currency: checkout.currency,
        name: siteConfig.name,
        description: "One-time local outreach pipeline access",
        order_id: checkout.razorpayOrderId,
        prefill: { name, email },
        notes: { tier: pricing.tier, releaseVersion: pricing.releaseVersion },
        theme: { color: "#09090B" },
        handler: (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => verifyPayment(response),
        modal: { ondismiss: () => setLoading(false) },
      });
      razorpay.open();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to open secure checkout");
      setLoading(false);
    }
  }

  async function createOrder(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Checkout could not be created");
      setOrder(data as CheckoutOrder);
      if (data.mock) {
        setLoading(false);
      } else {
        await openRazorpay(data as CheckoutOrder);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Checkout could not be created");
      setLoading(false);
    }
  }

  async function simulateMockPayment() {
    if (!order) return;
    await verifyPayment({
      razorpay_order_id: order.razorpayOrderId,
      razorpay_payment_id: `pay_mock_${Date.now()}`,
      razorpay_signature: "local-mock",
    });
  }

  return (
    <>
      <Button
        variant={compact ? "secondary" : "default"}
        size={compact ? "sm" : "lg"}
        className={className}
        onClick={startCheckout}
        {...props}
      >
        {compact ? `Get Access — ${price}` : `Buy & Download — ${price} via UPI`}
        {!compact && <ArrowRight size={16} />}
      </Button>
      {open && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
        <div role="dialog" aria-modal="true" aria-labelledby="checkout-title" className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-panel">
          <div className="flex items-start justify-between gap-4">
            <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">Secure one-time checkout</p><h2 id="checkout-title" className="mt-2 text-xl font-semibold tracking-tight">Get {siteConfig.name}</h2></div>
            <button onClick={() => setOpen(false)} className="rounded-md p-1 text-muted hover:bg-obsidian hover:text-ink" aria-label="Close checkout"><X size={18} /></button>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-md border border-line bg-obsidian p-3">
            <span className="text-sm text-muted">{pricing.tier === "early_bird" ? "Early Bird access" : "Standard access"}</span><span className="font-mono text-lg text-amber">{price}</span>
          </div>
          {siteConfig.checkoutMode === "topmate" ? <div className="mt-5 rounded-md border border-line bg-obsidian p-4 text-sm leading-6 text-muted">{error || "Topmate checkout is being prepared. Add NEXT_PUBLIC_TOPMATE_URL to enable this CTA."}</div> : order?.mock ? <div className="mt-5">
            <div className="rounded-md border border-amber/30 bg-amber/5 p-3 text-sm leading-6 text-zinc-300"><strong className="text-amber">Local preview mode.</strong> No real payment will be collected. Continue only to test the fulfillment flow.</div>
            <Button className="mt-4 w-full" onClick={simulateMockPayment} disabled={loading || !order.mockEnabled}>{loading ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}{order.mockEnabled ? "Simulate successful payment" : "Mock payments disabled in production"}</Button>
          </div> : <form onSubmit={createOrder} className="mt-5 space-y-4">
            <div><label htmlFor="checkout-name" className="mb-2 block text-xs text-muted">Name</label><Input id="checkout-name" autoComplete="name" required minLength={2} maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></div>
            <div><label htmlFor="checkout-email" className="mb-2 block text-xs text-muted">Email for receipt & download</label><Input id="checkout-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></div>
            {error && <p className="rounded-md border border-red-500/30 bg-red-500/5 p-3 text-xs leading-5 text-red-300" role="alert">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading || !name || !email}>{loading ? <Loader2 className="animate-spin" size={16} /> : <CreditCard size={16} />}{loading ? "Opening secure checkout…" : `Pay ${price} securely`}</Button>
            <p className="text-center text-[11px] leading-5 text-zinc-500">UPI, cards & netbanking via Razorpay. One-time payment; no subscription.</p>
          </form>}
          {error && order?.mock && <p className="mt-3 text-xs text-red-300" role="alert">{error}</p>}
          {siteConfig.checkoutMode === "topmate" && <p className="mt-4 text-xs leading-5 text-muted">You are being redirected to the configured Topmate checkout.</p>}
        </div>
      </div>}
    </>
  );
}
