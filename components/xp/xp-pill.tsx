"use client";

import Link from "next/link";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { EMPTY_XP, levelFor, type XpState } from "@/lib/xp";
import { todayISO } from "@/lib/utils";

/** Level and today's progress towards the daily goal, for the sidebar and phone header. */
export function XpPill({ compact = false }: { compact?: boolean }) {
  const hydrated = useHydrated();
  const [xp] = useStored<XpState>("xp", EMPTY_XP);
  const [goal] = useStored<number>("xp-goal", 50);
  if (!hydrated) return <span className={compact ? "size-11" : "h-12"} aria-hidden="true" />;
  const today = xp.days[todayISO()] ?? 0;
  const { level } = levelFor(xp.total);
  const pct = Math.min(1, today / goal);
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    <Link
      href="/xp"
      aria-label={`Level ${level}, ${today} of ${goal} XP today`}
      className={
        compact
          ? "relative grid size-11 place-items-center rounded-full border border-line bg-volt font-bold text-volt-ink"
          : "flex h-12 items-center gap-3 rounded-full border border-line bg-volt px-2 pr-4 font-bold text-volt-ink"
      }
    >
      <span className="relative grid size-10 place-items-center">
        <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="20" cy="20" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" />
          <circle cx="20" cy="20" r={r} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
        </svg>
        <span className="text-sm">{level}</span>
      </span>
      {!compact && (
        <span className="text-sm">
          {today}/{goal} XP today
        </span>
      )}
    </Link>
  );
}
