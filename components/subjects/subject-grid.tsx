"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectIcon } from "@/lib/icons";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { boardLabel, LEVELS, type Level, type SubjectSummary } from "@/lib/types";
import { useState } from "react";
import { subjectStyle } from "@/lib/utils";

/** All subjects, with the student's own listed first and marked with their board. */
export function SubjectGrid({ subjects: all }: { subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [picked, setPicked] = useState<Level | null>(null);
  const level: Level = picked ?? (hydrated ? (profile.level ?? "gcse") : "gcse");
  const subjects = all.filter((s) => (s.level ?? "gcse") === level);
  const mineIds = hydrated ? profile.subjects.map((s) => s.id) : [];
  const mine = subjects.filter((s) => mineIds.includes(s.id));
  const others = subjects.filter((s) => !mineIds.includes(s.id));

  const tile = (s: SubjectSummary) => {
    const board = profile.subjects.find((c) => c.id === s.id)?.board;
    return (
      <li key={s.id} style={subjectStyle(s.id)}>
        <Link href={`/subjects/${s.id}`} className="block h-full rounded-card">
          <Card interactive className="flex h-full items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-subject text-on-subject">
              <SubjectIcon name={s.icon} className="size-6" />
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className="font-sans text-base font-bold">{s.name}</span>
              {board ? (
                <Badge className="self-start">{boardLabel(board, s.labels)}</Badge>
              ) : (
                <span className="text-xs text-ink-soft">{s.boards.map((b) => boardLabel(b, s.labels)).join(", ")}</span>
              )}
            </span>
          </Card>
        </Link>
      </li>
    );
  };

  return (
    <div className="flex flex-col gap-10">
      <div role="radiogroup" aria-label="Level" className="flex gap-2">
        {(Object.keys(LEVELS) as Level[]).map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={level === l}
            onClick={() => setPicked(l)}
            className={
              "h-11 cursor-pointer rounded-full border border-line px-5 font-bold " + (level === l ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2")
            }
          >
            {LEVELS[l]}
          </button>
        ))}
      </div>
      {subjects.length === 0 && <p className="text-ink-soft">{LEVELS[level]} subjects are on their way.</p>}
      {mine.length > 0 && (
        <section aria-labelledby="your-subjects" className="flex flex-col gap-4">
          <h2 id="your-subjects" className="text-xl font-bold">Your subjects</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{mine.map(tile)}</ul>
        </section>
      )}
      <section aria-labelledby="all-subjects" className="flex flex-col gap-4">
        <h2 id="all-subjects" className="text-xl font-bold">{mine.length ? "Other subjects" : "All subjects"}</h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{others.map(tile)}</ul>
      </section>
    </div>
  );
}
