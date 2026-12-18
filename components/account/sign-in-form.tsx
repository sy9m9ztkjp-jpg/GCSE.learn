"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/cloud";

/** Username and password sign-in. Progress is pulled from the account afterwards. */
export function SignInForm({ onDone }: { onDone?: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="flex max-w-sm flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
          await signIn(u.trim(), p);
          onDone?.();
        } catch (err) {
          setError((err as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <label className="flex flex-col gap-2 font-bold">
        Username
        <input value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" required className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium" />
      </label>
      <label className="flex flex-col gap-2 font-bold">
        Password
        <input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" required className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium" />
      </label>
      {error && (
        <p role="alert" className="font-bold">
          {error}
        </p>
      )}
      <Button type="submit" disabled={busy} className="self-start">
        {busy ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
