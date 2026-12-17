"use client";

import { useState } from "react";
import { Check, ChevronDown, Calculator, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStored } from "@/lib/use-stored";
import { addXp, XP } from "@/lib/xp";
import { useHydrated } from "@/lib/use-hydrated";
import { DIFFICULTY, type BankQuestion, type QuestionResult } from "@/lib/practice-types";
import { cn, todayISO } from "@/lib/utils";

/*
 * One exam-style question, laid out like a real paper: part labels on the
 * left, marks in [brackets] on the right, dotted answer lines. Students work
 * on paper, open the mark scheme, and tick each mark they earned. That
 * score is saved and feeds their progress.
 */
export function QuestionCard({ q, number, showTopic = false }: { q: BankQuestion; number: number; showTopic?: boolean }) {
  const hydrated = useHydrated();
  const [results, setResults] = useStored<Record<string, QuestionResult>>("qbank", {});
  const saved = hydrated ? results[q.id] : undefined;
  const max = q.parts.reduce((n, p) => n + p.marks, 0);

  const [open, setOpen] = useState(false);
  const [ticked, setTicked] = useState<Set<string>>(new Set());
  const [showSolution, setShowSolution] = useState(false);
  // Levels-marked answers have fewer checkpoints than marks, so each tick is weighted.
  const lines = q.parts.reduce((n, p) => n + p.markScheme.length, 0);
  const score = Math.min(max, lines < max ? Math.round((ticked.size * max) / lines) : ticked.size);

  const toggle = (k: string) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  const save = () => {
    // XP only for marks above your previous best, so re-saving doesn't farm XP.
    addXp((score - Math.min(saved?.score ?? 0, score)) * XP.mark, "Exam question");
    setResults((r) => ({ ...r, [q.id]: { score: Math.max(score, r[q.id]?.score ?? 0), max, at: todayISO() } }));
  };

  const pct = saved ? saved.score / saved.max : 0;
  const scoreTone = !saved ? undefined : pct >= 0.8 ? "green" : pct >= 0.5 ? "amber" : "red";

  return (
    <article aria-labelledby={`q-${q.id}`} className="rounded-card border border-line bg-surface shadow-press-sm">
      <header className="flex flex-wrap items-center gap-2 border-b border-hair px-5 py-3">
        <h3 id={`q-${q.id}`} className="mr-auto text-base font-bold">
          Question {number}
          {showTopic && <span className="font-normal text-ink-soft"> · {q.topicTitle}</span>}
        </h3>
        <Badge>{DIFFICULTY[q.difficulty]}</Badge>
        {q.tier !== "both" && <Badge>{q.tier === "higher" ? "Higher" : "Foundation"}</Badge>}
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-soft">
          {q.calculator ? <Calculator className="size-4" aria-hidden="true" /> : <Ban className="size-4" aria-hidden="true" />}
          {q.calculator ? "Calculator" : "No calculator"}
        </span>
        {saved && scoreTone && (
          <Badge tone={scoreTone}>
            Scored {saved.score}/{saved.max}
          </Badge>
        )}
      </header>

      <div className="flex flex-col gap-5 px-5 py-5">
        {q.parts.map((p, i) => (
          <div key={i} className="flex gap-3">
            {p.label && <span className="font-sans font-bold">({p.label})</span>}
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-base">{p.text}</p>
              {/* Dotted answer lines, as on a real paper. Decorative only. */}
              <div aria-hidden="true" className="h-6 border-b border-dotted border-hair" />
            </div>
            <span className="shrink-0 self-end font-sans font-bold" aria-label={`${p.marks} marks`}>
              [{p.marks}]
            </span>
          </div>
        ))}
        <p className="text-right text-sm font-semibold text-ink-soft">Total: {max} marks</p>
      </div>

      <div className="border-t border-hair px-5 py-4">
        {!open ? (
          <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
            Show mark scheme
          </Button>
        ) : (
          <div className="flex flex-col gap-4">
            {q.parts.map((p, i) => (
              <div key={i} className="flex flex-col gap-2">
                <p>
                  <span className="font-semibold">{p.label ? `(${p.label}) ` : ""}Answer: </span>
                  <span className="font-sans font-bold">{p.answer}</span>
                </p>
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-sm text-ink-soft">
                    {p.markScheme.length > p.marks
                      ? `Credit any ${p.marks} of these points. Tick each one your answer makes.`
                      : p.markScheme.length < p.marks
                        ? "Marked in levels. Tick each point your answer develops well."
                        : "Tick each mark you earned."}
                  </legend>
                  {p.markScheme.map((m, j) => {
                    const k = `${i}-${j}`;
                    const on = ticked.has(k);
                    return (
                      <label
                        key={k}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-start gap-3 rounded-input border px-3 py-2",
                          "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring",
                          on ? "border-line bg-surface-2" : "border-hair",
                        )}
                      >
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(k)} />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-line",
                            on ? "bg-rag-green text-on-subject" : "bg-surface",
                          )}
                        >
                          {on && <Check className="size-4" strokeWidth={3} />}
                        </span>
                        <span className="text-sm">{m}</span>
                      </label>
                    );
                  })}
                </fieldset>
              </div>
            ))}

            {q.solution && (
              <div>
                <button
                  onClick={() => setShowSolution((v) => !v)}
                  aria-expanded={showSolution}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-semibold underline-offset-4 hover:underline"
                >
                  <ChevronDown className={cn("size-5 transition-transform", showSolution && "rotate-180")} aria-hidden="true" />
                  Worked solution
                </button>
                {showSolution && (
                  <ol className="mt-2 flex list-decimal flex-col gap-1 pl-6 marker:font-bold">
                    {q.solution.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" onClick={save}>
                Save score: {score}/{max}
              </Button>
              <span role="status" className="text-sm font-semibold text-ink-soft">
                {saved ? `Saved ${saved.score}/${saved.max}` : ""}
              </span>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
