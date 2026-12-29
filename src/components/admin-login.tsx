"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LockKeyhole } from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setError(data?.error || "Unable to sign in.");
      return;
    }
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md shadow-panel">
      <CardHeader>
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md border border-line bg-obsidian text-amber"><LockKeyhole size={18} /></div>
        <CardTitle>Admin access</CardTitle>
        <CardDescription>Protected order and release operations.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <Input type="password" autoComplete="current-password" placeholder="Admin password" value={password} onChange={(event) => setPassword(event.target.value)} aria-label="Admin password" />
          {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
          <Button className="w-full" disabled={loading || !password}>{loading ? "Checking…" : "Sign in"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
