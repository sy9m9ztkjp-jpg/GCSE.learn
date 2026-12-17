"use client";

import Link from "next/link";
import { Crown, Play } from "lucide-react";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { crowns, type LessonResult } from "@/lib/lesson-types";

/** Start a lesson, with crowns earned so far on this topic (max 3). */
export function LessonButton({ lessonKey, href }: { lessonKey: string; href: string }) {
  const hydrated = useHydrated();
  const [lessons] = useStored<Record<string, LessonResult & { good?: number }>>("lessons", {});
  const n = hydrated ? crowns(lessons[lessonKey]) : 0;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={href}
        className="inline-flex h-14 items-center gap-2 rounded-full border border-line bg-ink px-6 font-bold text-paper transition-transform active:scale-[0.97]"
      >
        <Play className="size-5" aria-hidden="true" /> {n ? "Next lesson" : "Start a lesson"}
      </Link>
      <span className="flex items-center gap-1" aria-label={`${n} of 3 crowns`}>
        {[0, 1, 2].map((i) => (
          <Crown key={i} className={i < n ? "size-6 fill-volt text-ink" : "size-6 text-ink opacity-30"} aria-hidden="true" />
        ))}
      </span>
    </div>
  );
}
