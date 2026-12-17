"use client";

import Link from "next/link";
import { Check, Crown, Lock, Star } from "lucide-react";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { crowns, type LessonResult } from "@/lib/lesson-types";
import { Skeleton } from "@/components/ui/states";
import type { Paper } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * Duolingo-style learning path for one subject and board: each topic is a
 * round node on a winding path, grouped into units by paper. Nothing is
 * locked (you can start anywhere), but the next topic to do is highlighted.
 * After 21st.dev "Lesson Path" (@ham7a311), in the Slush style.
 */
const OFFSETS = [0, 44, 72, 44, 0, -44, -72, -44];

export function LearnPath({ subject, board, papers }: { subject: string; board: string; papers: Paper[] }) {
  const hydrated = useHydrated();
  const [lessons] = useStored<Record<string, LessonResult & { good?: number }>>("lessons", {});
  if (!hydrated) return <Skeleton className="h-96" />;
  const all = papers.flatMap((p) => p.topics);
  const key = (id: string) => `${subject}/${board}/${id}`;
  const nextId = all.find((t) => crowns(lessons[key(t.id)]) === 0)?.id;
  let n = 0;

  return (
    <div className="flex flex-col gap-10">
      {papers.map((p, u) => (
        <section key={p.id} className="flex flex-col items-center gap-6">
          <div className="w-full rounded-card border border-line bg-subject p-5 text-on-subject">
            <p className="text-sm font-bold">Unit {u + 1}</p>
            <h3 className="text-xl text-on-subject">{p.name}</h3>
          </div>
          <ol className="flex flex-col items-center gap-5">
            {p.topics.map((t) => {
              const c = crowns(lessons[key(t.id)]);
              const isNext = t.id === nextId;
              const x = OFFSETS[n++ % OFFSETS.length];
              return (
                <li key={t.id} className="flex flex-col items-center gap-2" style={{ transform: `translateX(${x}px)` }}>
                  {isNext && <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-bold uppercase tracking-[0.032em]">Start</span>}
                  <Link
                    href={`/learn/${subject}/${board}/${t.id}`}
                    aria-label={`${t.title}: ${c} of 3 crowns`}
                    className={cn(
                      "grid size-20 place-items-center rounded-full border-2 border-line transition-transform active:scale-95",
                      "shadow-[0_6px_0_0_var(--line)] active:translate-y-1 active:shadow-[0_2px_0_0_var(--line)]",
                      c >= 3 ? "bg-volt text-volt-ink" : c > 0 ? "bg-violet text-violet-ink" : isNext ? "bg-subject text-on-subject" : "bg-surface text-ink",
                      isNext && "outline outline-4 outline-offset-4 outline-violet",
                    )}
                  >
                    {c >= 3 ? <Crown className="size-9" aria-hidden="true" /> : c > 0 ? <Check className="size-9" aria-hidden="true" /> : isNext ? <Star className="size-9" aria-hidden="true" /> : <Lock className="size-7 opacity-40" aria-hidden="true" />}
                  </Link>
                  <p className="max-w-44 text-center text-sm font-bold">{t.title}</p>
                  <span className="flex gap-0.5" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <Crown key={i} className={cn("size-4", i < c ? "fill-volt text-ink" : "text-ink opacity-25")} />
                    ))}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <p className="text-center text-sm text-ink-soft">Every topic is open. Earn up to three crowns per topic by scoring 80% or more in its lessons.</p>
    </div>
  );
}
