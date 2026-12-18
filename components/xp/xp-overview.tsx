"use client";

import Link from "next/link";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { streakFrom } from "@/lib/activity";
import { EMPTY_XP, XP, levelFor, levelName, type XpState } from "@/lib/xp";
import { Skeleton } from "@/components/ui/states";
import { Button } from "@/components/ui/button";
import { cn, todayISO } from "@/lib/utils";

/*
 * XP overview: level, daily goal, streak and the last two weeks.
 * Layout after 21st.dev "Learning Streak Tracker" (@codeandchill) and
 * "Achievement badge" (@trophyso), redrawn in the Slush style.
 */
const GOALS = [20, 50, 100, 150];

export function XpOverview({ compact = false }: { compact?: boolean }) {
  const hydrated = useHydrated();
  const [xp] = useStored<XpState>("xp", EMPTY_XP);
  const [goal, setGoal] = useStored<number>("xp-goal", 50);
  const [days] = useStored<string[]>("activity", []);
  if (!hydrated) return <Skeleton className="h-64" />;

  const today = xp.days[todayISO()] ?? 0;
  const { level, into, need } = levelFor(xp.total);
  const streak = streakFrom(days);
  const week = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const k = todayISO(d);
    return { k, n: xp.days[k] ?? 0, label: d.toLocaleDateString("en-GB", { weekday: "narrow" }) };
  });
  const max = Math.max(goal, ...week.map((w) => w.n));
  const met = today >= goal;

  return (
    <div className={cn("grid gap-4", compact ? "md:grid-cols-2" : "lg:grid-cols-3")}>
      <section className="flex flex-col gap-3 rounded-card border border-line bg-volt p-5 text-volt-ink">
        <p className="text-sm font-bold">Daily goal</p>
        <p className="font-display text-6xl leading-none">
          {today}
          <span className="text-2xl">/{goal} XP</span>
        </p>
        <div className="h-4 overflow-hidden rounded-full border border-line bg-paper" role="progressbar" aria-label="Daily goal" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(today, goal)}>
          <div className="h-full bg-ink transition-[width] duration-300" style={{ width: `${Math.min(100, (today / goal) * 100)}%` }} />
        </div>
        <p className="font-bold">{met ? "Goal smashed. Anything more is a bonus." : `${goal - today} XP to go today.`}</p>
        {streak > 0 && <p className="text-sm">{streak}-day streak</p>}
      </section>

      <section className="flex flex-col gap-3 rounded-card border border-line bg-band-lavender p-5">
        <p className="text-sm font-bold">Level {level}: {levelName(level)}</p>
        <p className="font-display text-6xl leading-none">{xp.total.toLocaleString("en-GB")}</p>
        <p className="text-sm font-bold">total XP</p>
        <div className="h-4 overflow-hidden rounded-full border border-line bg-paper" role="progressbar" aria-label="Progress to next level" aria-valuemin={0} aria-valuemax={need} aria-valuenow={into}>
          <div className="h-full bg-violet transition-[width] duration-300" style={{ width: `${(into / need) * 100}%` }} />
        </div>
        <p className="text-sm">{need - into} XP to level {level + 1}</p>
      </section>

      {!compact && (
        <section className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
          <p className="text-sm font-bold">Last two weeks</p>
          <ol className="flex h-32 items-end gap-1">
            {week.map((w, i) => (
              <li key={w.k} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span
                  className={cn("w-full rounded-t-md border border-line", w.n >= goal ? "bg-violet" : "bg-band-sky", i === 13 && "outline outline-2 outline-ink")}
                  style={{ height: `${Math.max(4, (w.n / max) * 100)}%` }}
                />
                <span className="text-xs">{w.label}</span>
                <span className="sr-only">
                  {w.k}: {w.n} XP
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!compact ? (
        <>
          <fieldset className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5 lg:col-span-2">
            <legend className="sr-only">Daily goal</legend>
            <p className="font-bold">Set your daily goal</p>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <label
                  key={g}
                  className={cn(
                    "inline-flex h-11 cursor-pointer items-center rounded-full border border-line px-5 font-bold",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    goal === g ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2",
                  )}
                >
                  <input type="radio" name="goal" className="sr-only" checked={goal === g} onChange={() => setGoal(g)} />
                  {g} XP
                </label>
              ))}
            </div>
            <p className="text-sm text-ink-soft">About 10 minutes of practice earns 50 XP.</p>
          </fieldset>
          <section className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5">
            <p className="font-bold">How to earn XP</p>
            <ul className="flex flex-col gap-1 text-sm">
              <li>Correct answer in a lesson: {XP.lessonCorrect} XP</li>
              <li>Finish a lesson: {XP.lessonDone} XP, plus {XP.perfect} for no mistakes</li>
              <li>Each mark on an exam question: {XP.mark} XP</li>
              <li>Correct quiz answer: {XP.quizCorrect} XP</li>
              <li>Each flashcard reviewed: {XP.card} XP</li>
            </ul>
          </section>
        </>
      ) : (
        <div className="md:col-span-2">
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/xp">See your XP</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/leaderboard">School leaderboard</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
