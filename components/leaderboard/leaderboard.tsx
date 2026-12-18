"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Crown } from "lucide-react";
import { Skeleton, EmptyState } from "@/components/ui/states";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { cloudEnabled, currentSession, mySchoolBoard, schoolLeaderboard, SESSION_EVENT, type SchoolRow, type StudentRow } from "@/lib/cloud";
import { LEVELS, type Level } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * School leaderboard: schools ranked by their students' XP, plus the top
 * students in your own school (usernames only, visible only to classmates).
 * After 21st.dev "Leaderboard Table" (@arihantcodes_1f7b8c4d), Slush style.
 */
export function Leaderboard() {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [period, setPeriod] = useState<"week" | "all">("week");
  const [level, setLevel] = useState<Level | "all">("all");
  const [schools, setSchools] = useState<SchoolRow[] | null>(null);
  const [mine, setMine] = useState<StudentRow[] | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const on = () => setSignedIn(!!currentSession());
    on();
    window.addEventListener(SESSION_EVENT, on);
    return () => window.removeEventListener(SESSION_EVENT, on);
  }, []);

  useEffect(() => {
    if (!cloudEnabled()) return;
    setSchools(null);
    setError(false);
    schoolLeaderboard(period, level === "all" ? undefined : level)
      .then(setSchools)
      .catch(() => setError(true));
    if (signedIn) mySchoolBoard(period).then(setMine).catch(() => setMine([]));
  }, [period, level, signedIn]);

  if (!hydrated) return <Skeleton className="h-96" />;
  if (!cloudEnabled())
    return (
      <EmptyState
        icon={<Crown />}
        title="Leaderboards are coming soon"
        body="School leaderboards switch on once accounts are live. Keep earning XP: it's all saved on this device."
      />
    );

  const chip = (on: boolean) => cn("h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-bold", on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={period === "week"} onClick={() => setPeriod("week")} className={chip(period === "week")}>
          This week
        </button>
        <button type="button" aria-pressed={period === "all"} onClick={() => setPeriod("all")} className={chip(period === "all")}>
          All time
        </button>
        <span className="mx-1 w-px self-stretch bg-hair" aria-hidden="true" />
        {(["all", "gcse", "alevel"] as const).map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={chip(level === l)}>
            {l === "all" ? "Everyone" : LEVELS[l]}
          </button>
        ))}
      </div>

      <section aria-labelledby="schools-h" className="flex flex-col gap-3">
        <h2 id="schools-h" className="text-2xl">
          Top schools
        </h2>
        {error ? (
          <p className="font-bold">Couldn't load the leaderboard. Check your connection and try again.</p>
        ) : !schools ? (
          <Skeleton className="h-64" />
        ) : schools.length === 0 ? (
          <p className="text-ink-soft">No XP yet {period === "week" ? "this week" : ""}. Be the first school on the board.</p>
        ) : (
          <ol className="overflow-hidden rounded-card border border-line bg-surface">
            {schools.map((s, i) => {
              const me = s.school === profile.school;
              return (
                <li key={s.school} className={cn("flex items-center gap-4 border-t border-hair px-4 py-3 first:border-t-0 sm:px-5", me && "bg-band-sky")}>
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full border border-line font-display text-lg",
                      i === 0 ? "bg-volt text-volt-ink" : i < 3 ? "bg-band-lavender" : "bg-paper",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-bold">
                      {s.school}
                      {me ? " (your school)" : ""}
                    </span>
                    <span className="text-sm text-ink-soft">
                      {s.students} {s.students === 1 ? "student" : "students"}
                    </span>
                  </span>
                  <span className="font-display text-xl">{Number(s.xp).toLocaleString("en-GB")} XP</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section aria-labelledby="mine-h" className="flex flex-col gap-3">
        <h2 id="mine-h" className="text-2xl">
          {profile.school ? `Top at ${profile.school}` : "Your school"}
        </h2>
        {!signedIn ? (
          <div className="flex flex-col items-start gap-3 rounded-card border border-line bg-band-lavender p-5">
            <p className="font-bold">Sign in to see your classmates and add your XP to your school.</p>
            <Button asChild variant="secondary" size="sm">
              <Link href="/settings#account-h">Sign in or create an account</Link>
            </Button>
          </div>
        ) : !mine ? (
          <Skeleton className="h-40" />
        ) : (
          <ol className="overflow-hidden rounded-card border border-line bg-surface">
            {mine.map((r, i) => (
              <li key={r.username} className={cn("flex items-center gap-4 border-t border-hair px-4 py-3 first:border-t-0 sm:px-5", r.is_me && "bg-volt text-volt-ink")}>
                <span className="w-8 text-center font-display text-lg">{i + 1}</span>
                <span className="flex-1 truncate font-bold">
                  {r.username}
                  {r.is_me ? " (you)" : ""}
                </span>
                <span className="font-bold">{r.xp.toLocaleString("en-GB")} XP</span>
              </li>
            ))}
          </ol>
        )}
        <p className="text-sm text-ink-soft">Only students at your school can see these usernames. Leaderboards count XP earned while signed in.</p>
      </section>
    </div>
  );
}
