"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RecoverForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestCode(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/recover/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to request a code");
      // Keep the response generic even for an unknown email.
      setMessage(data.message || "If a paid purchase exists for that email, a recovery code has been sent.");
      setStep("code");
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Unable to request a code"); }
    setLoading(false);
  }

  async function verifyCode(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/recover/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, code }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Invalid or expired code");
      window.location.assign(data.redirectUrl);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Invalid or expired code"); setLoading(false); }
  }

  return <div>{step === "email" ? <form onSubmit={requestCode} className="mt-7 space-y-4"><div><label htmlFor="recover-email" className="mb-2 block text-xs text-muted">Purchase email</label><Input id="recover-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></div>{error && <p className="text-sm text-red-300" role="alert">{error}</p>}<Button type="submit" className="w-full" disabled={loading || !email}>{loading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}{loading ? "Sending…" : "Send recovery code"}<ArrowRight size={15} /></Button></form> : <form onSubmit={verifyCode} className="mt-7 space-y-4"><div className="rounded-md border border-emerald/30 bg-emerald/5 p-3 text-sm leading-6 text-zinc-300"><Check size={15} className="mr-2 inline text-emerald" />{message}</div><div><label htmlFor="recover-code" className="mb-2 block text-xs text-muted">6-digit code</label><Input id="recover-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" className="font-mono text-lg tracking-[0.3em]" /></div><p className="text-xs leading-5 text-zinc-500">Code expires in 15 minutes. Maximum 5 attempts.</p>{error && <p className="text-sm text-red-300" role="alert">{error}</p>}<Button type="submit" className="w-full" disabled={loading || code.length !== 6}>{loading ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}{loading ? "Verifying…" : "Verify & get download link"}</Button><button type="button" onClick={() => { setStep("email"); setError(""); }} className="w-full text-center text-xs text-muted hover:text-ink">Use a different email</button></form>}</div>;
}
