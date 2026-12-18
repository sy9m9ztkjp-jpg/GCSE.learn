"use client";

/*
 * Accounts and sync through Supabase, using its REST APIs directly (no SDK).
 * Switched on by NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in
 * Vercel. Without them the site works exactly as before, saving on the device.
 * Schema: supabase/schema.sql.
 */
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const SESSION_KEY = "dot-learn:session";
export const SESSION_EVENT = "dot-learn:session";

export const cloudEnabled = () => !!(URL_ && KEY);

export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number; // seconds since epoch
  user: { id: string };
  username: string;
}

const emailFor = (username: string) => `${username.toLowerCase()}@students.dot-learn.app`;

function load(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null");
  } catch {
    return null;
  }
}
function save(s: Session | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function currentSession() {
  return typeof window === "undefined" ? null : load();
}

async function call<T>(path: string, init: RequestInit & { auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = { apikey: KEY, "content-type": "application/json", ...(init.headers as Record<string, string>) };
  if (init.auth) {
    const s = await fresh();
    if (!s) throw new Error("Please sign in again.");
    headers.authorization = `Bearer ${s.access_token}`;
  } else headers.authorization = `Bearer ${KEY}`;
  const res = await fetch(`${URL_}${path}`, { ...init, headers });
  const text = await res.text();
  const body = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(body?.msg ?? body?.message ?? body?.error_description ?? "Something went wrong. Try again.");
  return body as T;
}

/** The current session, refreshed if it is about to expire. */
async function fresh(): Promise<Session | null> {
  const s = load();
  if (!s) return null;
  if (s.expires_at - 60 > Date.now() / 1000) return s;
  try {
    const r = await fetch(`${URL_}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: { apikey: KEY, "content-type": "application/json" },
      body: JSON.stringify({ refresh_token: s.refresh_token }),
    });
    if (!r.ok) throw new Error();
    const t = await r.json();
    const next = { ...s, access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at ?? Date.now() / 1000 + t.expires_in };
    save(next);
    return next;
  } catch {
    save(null);
    return null;
  }
}

type TokenResponse = { access_token: string; refresh_token: string; expires_in: number; expires_at?: number; user: { id: string } };
const toSession = (t: TokenResponse, username: string): Session => ({
  access_token: t.access_token,
  refresh_token: t.refresh_token,
  expires_at: t.expires_at ?? Math.floor(Date.now() / 1000) + t.expires_in,
  user: { id: t.user.id },
  username,
});

export async function usernameAvailable(username: string) {
  return call<boolean>("/rest/v1/rpc/username_available", { method: "POST", body: JSON.stringify({ name: username }) });
}

export async function signUp(username: string, password: string, profile: { school: string; level: string }) {
  if (!(await usernameAvailable(username))) throw new Error("That username is taken. Try another.");
  const t = await call<TokenResponse>("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email: emailFor(username), password }) });
  if (!t.access_token) throw new Error("Accounts need email confirmation switched off in Supabase.");
  save(toSession(t, username));
  await call("/rest/v1/profiles", {
    method: "POST",
    auth: true,
    headers: { prefer: "return=minimal" },
    body: JSON.stringify({ id: t.user.id, username, school: profile.school, level: profile.level }),
  });
}

export async function signIn(username: string, password: string) {
  const t = await call<TokenResponse>("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email: emailFor(username), password }),
  }).catch(() => {
    throw new Error("That username and password don't match.");
  });
  save(toSession(t, username));
}

export function signOut() {
  save(null);
}

export async function updateProfile(p: { username?: string; school?: string; level?: string }) {
  const s = load();
  if (!s) return;
  await call(`/rest/v1/profiles?id=eq.${s.user.id}`, { method: "PATCH", auth: true, headers: { prefer: "return=minimal" }, body: JSON.stringify(p) });
}

export async function pullProgress(): Promise<{ data: Record<string, unknown>; updated_at: string } | null> {
  const s = load();
  if (!s) return null;
  const rows = await call<{ data: Record<string, unknown>; updated_at: string }[]>(`/rest/v1/progress?user_id=eq.${s.user.id}&select=data,updated_at`, { auth: true });
  return rows[0] ?? null;
}

export async function pushProgress(data: Record<string, unknown>) {
  const s = load();
  if (!s) return;
  await call("/rest/v1/progress", {
    method: "POST",
    auth: true,
    headers: { prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ user_id: s.user.id, data, updated_at: new Date().toISOString() }),
  });
}

export async function addXpRemote(amount: number) {
  if (!load()) return;
  await call("/rest/v1/rpc/add_xp", { method: "POST", auth: true, body: JSON.stringify({ amount }) });
}

export type SchoolRow = { school: string; xp: number; students: number };
export type StudentRow = { username: string; xp: number; is_me: boolean };

export async function schoolLeaderboard(period: "week" | "all", level?: string) {
  return call<SchoolRow[]>("/rest/v1/rpc/school_leaderboard", { method: "POST", body: JSON.stringify({ period, lvl: level ?? null }) });
}
export async function mySchoolBoard(period: "week" | "all") {
  return call<StudentRow[]>("/rest/v1/rpc/my_school_board", { method: "POST", auth: true, body: JSON.stringify({ period }) });
}
export async function knownSchools(q: string) {
  return call<{ school: string; students: number }[]>("/rest/v1/rpc/known_schools", { method: "POST", body: JSON.stringify({ q }) });
}
