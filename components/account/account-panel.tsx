"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SignInForm } from "@/components/account/sign-in-form";
import { useProfile } from "@/lib/profile";
import { cloudEnabled, currentSession, SESSION_EVENT, signOut, signUp } from "@/lib/cloud";

/** Settings: create an account, sign in or sign out. Hidden until accounts are switched on. */
export function AccountPanel() {
  const [profile] = useProfile();
  const [session, setSession] = useState(currentSession());
  const [mode, setMode] = useState<"create" | "signin">("create");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const on = () => setSession(currentSession());
    on();
    window.addEventListener(SESSION_EVENT, on);
    return () => window.removeEventListener(SESSION_EVENT, on);
  }, []);

  if (!cloudEnabled()) return null;
  return (
    <section aria-labelledby="account-h" className="flex flex-col gap-4">
      <h2 id="account-h" className="text-xl font-bold">
        Account
      </h2>
      {session ? (
        <div className="flex flex-wrap items-center gap-3">
          <p>
            Signed in as <span className="font-bold">{session.username}</span>. Your progress is saved to your account.
          </p>
          <Button variant="secondary" size="sm" onClick={signOut}>
            Sign out
          </Button>
        </div>
      ) : mode === "signin" ? (
        <>
          <SignInForm />
          <button type="button" onClick={() => setMode("create")} className="min-h-11 self-start font-bold underline underline-offset-4">
            Create an account instead
          </button>
        </>
      ) : (
        <form
          className="flex max-w-sm flex-col gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!profile.username || !profile.school) return setError("Add a username and school above first.");
            if (password.length < 8) return setError("Choose a password with at least 8 characters.");
            setBusy(true);
            setError("");
            try {
              await signUp(profile.username, password, { school: profile.school, level: profile.level ?? "gcse" });
            } catch (err) {
              setError((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <p>Save your progress and join your school's leaderboard as {profile.username ? <b>{profile.username}</b> : "your username"}.</p>
          <label className="flex flex-col gap-2 font-bold">
            Choose a password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium" />
          </label>
          {error && (
            <p role="alert" className="font-bold">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} className="self-start">
            {busy ? "Creating…" : "Create account"}
          </Button>
          <button type="button" onClick={() => setMode("signin")} className="min-h-11 self-start font-bold underline underline-offset-4">
            I already have an account
          </button>
        </form>
      )}
    </section>
  );
}
