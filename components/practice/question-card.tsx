"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Calculator, Ban, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStored } from "@/lib/use-stored";
import { addXp, XP } from "@/lib/xp";
import { useHydrated } from "@/lib/use-hydrated";
import { DIFFICULTY, type BankQuestion, type QuestionResult } from "@/lib/practice-types";
import { cn, todayISO } from "@/lib/utils";
import { checkNumeric, numericTargets } from "@/lib/auto-mark";

/*
 * One exam-style question, laid out like a real paper: part labels on the
 * left, marks in [brackets] on the right, dotted answer lines. Students work
 * on paper, open the mark scheme, and tick each mark they earned. That
 * score is saved and feeds their progress.
 *
 * Parts with a numeric answer get an answer box that marks itself, and
 * multiple-choice parts mark on the first pick. When every part marks
 * itself, the score saves on its own.
 */

/** How an auto-marked part ended: right, wrong (multiple choice), or given up. */
type AutoState = { status: "correct" | "wrong" | "revealed"; pick?: number };
export function QuestionCard({ q, number, showTopic = false }: { q: BankQuestion; number: number; showTopic?: boolean }) {
  const hydrated = useHydrated();
  const [results, setResults] = useStored<Record<string, QuestionResult>>("qbank", {});
  const saved = hydrated ? results[q.id] : undefined;
  const max = q.parts.reduce((n, p) => n + p.marks, 0);

  const [open, setOpen] = useState(false);
  const [ticked, setTicked] = useState<Set<string>>(new Set());
  const [showSolution, setShowSolution] = useState(false);

  // Which parts mark themselves.
  const kinds = useMemo(
    () => q.parts.map((p) => (p.choices?.length ? "choice" : numericTargets(p.answer) ? "numeric" : "self") as "choice" | "numeric" | "self"),
    [q.parts],
  );
  const [auto, setAuto] = useState<Record<number, AutoState>>({});
  const allAuto = kinds.every((k) => k !== "self");
  const autoScore = q.parts.reduce((n, p, i) => n + (auto[i]?.status === "correct" ? p.marks : 0), 0);

  // Self-marked parts: levels-marked answers have fewer checkpoints than marks, so each tick is weighted.
  const selfParts = q.parts.filter((_, i) => kinds[i] === "self");
  const selfMax = selfParts.reduce((n, p) => n + p.marks, 0);
  const selfLines = selfParts.reduce((n, p) => n + p.markScheme.length, 0);
  const selfScore = Math.min(selfMax, selfLines < selfMax ? Math.round((ticked.size * selfMax) / Math.max(1, selfLines)) : ticked.size);
  const score = autoScore + selfScore;

  const toggle = (k: string) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  const save = (s = score) => {
    // XP only for marks above your previous best, so re-saving doesn't farm XP.
    addXp((s - Math.min(saved?.score ?? 0, s)) * XP.mark, "Exam question");
    setResults((r) => ({ ...r, [q.id]: { score: Math.max(s, r[q.id]?.score ?? 0), max, at: todayISO() } }));
  };

  // Every part marks itself: save as soon as the last one is finished.
  const autoSaved = useRef(false);
  const allDone = q.parts.every((_, i) => auto[i]);
  useEffect(() => {
    if (allAuto && allDone && !autoSaved.current) {
      autoSaved.current = true;
      save(autoScore);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allAuto, allDone, autoScore]);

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
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <p className="text-base">{p.text}</p>
              {kinds[i] === "choice" ? (
                <ChoicePart
                  id={`${q.id}-${i}`}
                  choices={p.choices!}
                  answer={p.answer}
                  state={auto[i]}
                  onPick={(j) => setAuto((a) => ({ ...a, [i]: { status: p.choices![j] === p.answer ? "correct" : "wrong", pick: j } }))}
                />
              ) : kinds[i] === "numeric" ? (
                <NumericPart
                  id={`${q.id}-${i}`}
                  answer={p.answer}
                  state={auto[i]}
                  onDone={(status) => setAuto((a) => ({ ...a, [i]: { status } }))}
                />
              ) : (
                /* Dotted answer lines, as on a real paper. Decorative only. */
                <div aria-hidden="true" className="h-6 border-b border-dotted border-hair" />
              )}
            </div>
            <span className="shrink-0 self-start font-sans font-bold" aria-label={`${p.marks} ${p.marks === 1 ? "mark" : "marks"}`}>
              [{p.marks}]
            </span>
          </div>
        ))}
        <p className="text-right text-sm font-semibold text-ink-soft">Total: {max} {max === 1 ? "mark" : "marks"}</p>
      </div>

      {allAuto ? (
        allDone && (
          <p role="status" className="border-t border-hair px-5 py-4 text-sm font-semibold">
            Marked: {autoScore}/{max}. Saved to your progress.
          </p>
        )
      ) : (
      <div className="border-t border-hair px-5 py-4">
        {!open ? (
          <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
            Show mark scheme
          </Button>
        ) : (
          <div className="flex flex-col gap-4">
            {q.parts.map((p, i) => kinds[i] !== "self" ? null : (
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
              <Button size="sm" onClick={() => save()}>
                Save score: {score}/{max}
              </Button>
              <span role="status" className="text-sm font-semibold text-ink-soft">
                {saved ? `Saved ${saved.score}/${saved.max}` : ""}
              </span>
            </div>
          </div>
        )}
      </div>
      )}
    </article>
  );
}

/** Four options; the first pick is final. */
function ChoicePart({ id, choices, answer, state, onPick }: { id: string; choices: string[]; answer: string; state?: AutoState; onPick: (j: number) => void }) {
  const done = !!state;
  return (
    <div role="radiogroup" aria-label="Options" className="flex flex-col gap-2">
      {choices.map((c, j) => {
        const right = c === answer;
        const picked = state?.pick === j;
        return (
          <button
            key={j}
            role="radio"
            aria-checked={picked}
            disabled={done}
            onClick={() => onPick(j)}
            className={cn(
              "flex min-h-11 items-start gap-3 rounded-input border px-3 py-2 text-left text-sm transition-colors",
              !done && "cursor-pointer border-hair hover:border-line hover:bg-surface-2",
              done && right && "border-line bg-rag-green/20 font-semibold",
              done && picked && !right && "border-line bg-rag-red/15",
              done && !right && !picked && "border-hair opacity-60",
            )}
          >
            <span aria-hidden="true" className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-line", done && right && "bg-rag-green text-on-subject", done && picked && !right && "bg-rag-red text-on-subject")}>
              {done && right ? <Check className="size-4" strokeWidth={3} /> : done && picked ? <X className="size-4" strokeWidth={3} /> : null}
            </span>
            <span>{c}</span>
          </button>
        );
      })}
      <p role="status" className="text-sm font-semibold" id={`${id}-st`}>
        {state ? (state.status === "correct" ? "Correct." : "Not this time. The right answer is ticked.") : ""}
      </p>
    </div>
  );
}

/** A typed answer, checked against the numeric answer to the precision given. */
function NumericPart({ id, answer, state, onDone }: { id: string; answer: string; state?: AutoState; onDone: (s: "correct" | "revealed") => void }) {
  const targets = useMemo(() => numericTargets(answer)!, [answer]);
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState("");
  const done = !!state;
  const check = () => {
    const r = checkNumeric(value, targets);
    if (r === "empty") return setMsg("Type a number first.");
    if (r === "correct") {
      setMsg("");
      return onDone("correct");
    }
    setTries((t) => t + 1);
    setMsg(targets.length > 1 ? `Not quite. This answer has ${targets.length} values: give them all.` : "Not quite. Check your working and try again.");
  };
  if (done)
    return (
      <p role="status" className={cn("rounded-input border px-3 py-2 text-sm font-semibold", state.status === "correct" ? "border-line bg-rag-green/20" : "border-hair bg-surface-2")}>
        {state.status === "correct" ? `Correct: ${answer}` : `Answer: ${answer}`}
      </p>
    );
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        check();
      }}
    >
      <label htmlFor={`${id}-in`} className="text-sm font-semibold">
        Your answer
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id={`${id}-in`}
          enterKeyHint="done"
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-describedby={`${id}-msg`}
          className="min-h-11 w-44 rounded-input border border-line bg-surface px-3 font-sans text-base"
        />
        <Button type="submit" size="sm">
          Check
        </Button>
        {tries > 0 && (
          <Button type="button" size="sm" variant="secondary" onClick={() => onDone("revealed")}>
            Show answer
          </Button>
        )}
      </div>
      <p id={`${id}-msg`} role="status" className="text-sm text-ink-soft">
        {msg || (targets.length > 1 ? `Give all ${targets.length} values, separated by commas. Units are optional.` : "Units are optional.")}
      </p>
    </form>
  );
}
