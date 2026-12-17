"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/ui/confetti";
import { Sticker } from "@/components/ui/stickers";
import { useStored } from "@/lib/use-stored";
import { addXp, XP } from "@/lib/xp";
import type { LessonItem, LessonResult } from "@/lib/lesson-types";
import type { QuestionResult } from "@/lib/practice-types";
import { cn, todayISO } from "@/lib/utils";

/*
 * A short Duolingo-style lesson on one topic: about ten questions, instant
 * feedback, XP for every correct answer. Written questions are self-marked
 * against the mark scheme. Path and session layout after 21st.dev "Lesson
 * Path" (@ham7a311), redrawn in the Slush style.
 */
const LENGTH = 10;

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function Lesson({ pool, lessonKey, title, backHref }: { pool: LessonItem[]; lessonKey: string; title: string; backHref: string }) {
  const [lessons, setLessons] = useStored<Record<string, LessonResult & { good?: number }>>("lessons", {});
  const [, setResults] = useStored<Record<string, QuestionResult>>("qbank", {});
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<LessonItem[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [showScheme, setShowScheme] = useState(false);
  const [right, setRight] = useState(0);
  const [earned, setEarned] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  // Pick a fresh mix each round: mostly quick questions, two or three written.
  useEffect(() => {
    const mcq = shuffle(pool.filter((p) => p.kind === "mcq"));
    const written = shuffle(pool.filter((p) => p.kind === "written"));
    const nWritten = mcq.length >= 7 ? Math.min(3, written.length) : Math.min(LENGTH, written.length);
    setItems(shuffle([...mcq.slice(0, LENGTH - nWritten), ...written.slice(0, nWritten)]).slice(0, LENGTH));
    setI(0);
    setRight(0);
    setEarned(0);
    setMistakes(0);
  }, [pool, round]);

  const item = items?.[i];
  const finished = items && i >= items.length;
  const gain = (n: number) => {
    addXp(n, "Lesson");
    setEarned((e) => e + n);
  };

  const reset = () => {
    setPicked(null);
    setChecked(false);
    setTicked(new Set());
    setShowScheme(false);
  };
  const next = () => {
    reset();
    const last = items && i + 1 >= items.length;
    if (last) {
      const acc = right / items.length;
      const bonus = XP.lessonDone + (mistakes === 0 ? XP.perfect : 0);
      gain(bonus);
      setLessons((l) => {
        const prev = l[lessonKey];
        return {
          ...l,
          [lessonKey]: {
            best: Math.max(prev?.best ?? 0, acc),
            times: (prev?.times ?? 0) + 1,
            good: (prev?.good ?? 0) + (acc >= 0.8 ? 1 : 0),
            at: todayISO(),
          },
        };
      });
    }
    setI((x) => x + 1);
  };

  useEffect(() => {
    if (!item || item.kind !== "mcq") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("textarea,input")) return;
      const n = Number(e.key);
      if (!checked && n >= 1 && n <= item.options.length) setPicked(n - 1);
      if (e.key === "Enter") {
        e.preventDefault();
        if (!checked && picked !== null) check();
        else if (checked) next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const check = () => {
    if (!item || item.kind !== "mcq" || picked === null) return;
    setChecked(true);
    if (picked === item.answer) {
      setRight((r) => r + 1);
      gain(XP.lessonCorrect);
    } else setMistakes((m) => m + 1);
  };

  const scoreWritten = () => {
    if (!item || item.kind !== "written") return;
    const max = item.q.parts.reduce((n, p) => n + p.marks, 0);
    const score = Math.min(ticked.size, max);
    setChecked(true);
    if (score >= Math.ceil(max / 2)) setRight((r) => r + 1);
    else setMistakes((m) => m + 1);
    gain(score * XP.mark);
    setResults((r) => ({ ...r, [item.q.id]: { score: Math.max(score, r[item.q.id]?.score ?? 0), max, at: todayISO() } }));
  };

  const progress = useMemo(() => (items ? (Math.min(i, items.length) / items.length) * 100 : 0), [i, items]);

  if (!items) return null;
  if (items.length === 0)
    return (
      <div className="flex flex-col items-start gap-4 rounded-card border border-line bg-surface p-6">
        <p className="text-lg font-bold">A lesson for this topic is on its way.</p>
        <Button asChild variant="secondary">
          <Link href={backHref}>Back to the topic</Link>
        </Button>
      </div>
    );

  if (finished) {
    const acc = right / items.length;
    return (
      <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-hero border border-line bg-band-sky px-6 py-12 text-center">
        <Confetti />
        <Sticker kind={acc >= 0.8 ? "star" : "rocket"} color={acc >= 0.8 ? "sun" : "ember"} size={96} rotate={-8} />
        <h2 className="font-display text-[clamp(2.5rem,8vw,5rem)] font-normal leading-[0.95]">{acc >= 0.8 ? "lesson nailed." : "lesson done."}</h2>
        <div className="grid w-full max-w-md grid-cols-2 gap-3">
          <div className="rounded-card border border-line bg-volt p-4 text-volt-ink">
            <p className="text-sm font-bold">XP earned</p>
            <p className="font-display text-4xl leading-none">+{earned}</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-4">
            <p className="text-sm font-bold">Accuracy</p>
            <p className="font-display text-4xl leading-none">{Math.round(acc * 100)}%</p>
          </div>
        </div>
        {mistakes === 0 && <p className="font-bold">No mistakes: +{XP.perfect} XP bonus.</p>}
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={() => setRound((r) => r + 1)}>
            Another lesson
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href={backHref}>Back to {title}</Link>
          </Button>
        </div>
      </div>
    );
  }

  const correct = item!.kind === "mcq" && checked && picked === item!.answer;
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 pb-40 lg:pb-8">
      <div className="flex items-center gap-3">
        <Link href={backHref} aria-label="Leave the lesson" className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:bg-surface-2">
          <X className="size-5" aria-hidden="true" />
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full border border-line bg-surface" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={i}>
          <div className="h-full bg-violet transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <p className="shrink-0 rounded-full border border-line bg-volt px-3 py-1 text-sm font-bold text-volt-ink">+{earned} XP</p>
      </div>

      {item!.kind === "mcq" ? (
        <>
          <p className="whitespace-pre-line text-2xl font-bold leading-snug">{item!.prompt}</p>
          <div role="radiogroup" aria-label="Answers" className="flex flex-col gap-3">
            {item!.options.map((o, n) => {
              const isPick = picked === n;
              const isAns = checked && n === item!.answer;
              const wrongPick = checked && isPick && n !== item!.answer;
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={isPick}
                  disabled={checked}
                  onClick={() => setPicked(n)}
                  className={cn(
                    "flex min-h-14 cursor-pointer items-center gap-3 rounded-card border-2 px-4 py-3 text-left font-medium transition-colors disabled:cursor-default",
                    isAns ? "border-line bg-violet text-violet-ink" : wrongPick ? "border-line bg-rag-red text-on-subject" : isPick ? "border-ink bg-band-sky" : "border-hair bg-surface hover:border-line",
                  )}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-current text-sm font-bold">{n + 1}</span>
                  <span>{o}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Exam question · {item!.q.parts.reduce((n, p) => n + p.marks, 0)} marks
          </p>
          {item!.q.parts.map((p, n) => (
            <p key={n} className="whitespace-pre-line text-xl font-bold leading-snug">
              {p.label ? `(${p.label}) ` : ""}
              {p.text}
            </p>
          ))}
          <label className="flex flex-col gap-2 text-sm font-bold">
            Your answer <span className="font-medium text-ink-soft">Write it here or on paper, then check the mark scheme.</span>
            <textarea rows={4} className="rounded-input border border-line bg-surface p-3 text-base font-medium" />
          </label>
          {!showScheme ? (
            <Button variant="secondary" className="self-start" onClick={() => setShowScheme(true)}>
              Check against the mark scheme
            </Button>
          ) : (
            <fieldset className="flex flex-col gap-2 rounded-card border border-line bg-surface p-4" disabled={checked}>
              <legend className="px-1 text-sm font-bold">
                {item!.q.parts[0].markScheme.length > item!.q.parts[0].marks ? `Credit any ${item!.q.parts[0].marks}. Tick what you got.` : "Tick each mark you got."}
              </legend>
              {item!.q.parts.flatMap((p) => p.markScheme).map((m, n) => (
                <label key={n} className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                  <input
                    type="checkbox"
                    className="mt-1 size-5 shrink-0 accent-[var(--violet)]"
                    checked={ticked.has(n)}
                    onChange={() =>
                      setTicked((t) => {
                        const x = new Set(t);
                        if (x.has(n)) x.delete(n);
                        else x.add(n);
                        return x;
                      })
                    }
                  />
                  <span>{m}</span>
                </label>
              ))}
            </fieldset>
          )}
        </div>
      )}

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-line px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 lg:static lg:rounded-card lg:border",
          checked ? (item!.kind === "mcq" ? (correct ? "bg-violet text-violet-ink" : "bg-rag-red text-on-subject") : "bg-band-lavender") : "bg-paper",
        )}
      >
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3">
          <p role="status" className="flex items-center gap-2 text-lg font-bold">
            {checked && item!.kind === "mcq" && (correct ? <Check aria-hidden="true" /> : <X aria-hidden="true" />)}
            {checked
              ? item!.kind === "mcq"
                ? correct
                  ? `Correct! +${XP.lessonCorrect} XP`
                  : `Answer: ${item!.options[item!.answer]}`
                : `Scored ${Math.min(ticked.size, item!.q.parts.reduce((n, p) => n + p.marks, 0))} marks`
              : ""}
          </p>
          {!checked ? (
            item!.kind === "mcq" ? (
              <Button size="lg" onClick={check} disabled={picked === null}>
                Check
              </Button>
            ) : (
              <Button size="lg" onClick={scoreWritten} disabled={!showScheme}>
                Save my marks
              </Button>
            )
          ) : (
            <Button size="lg" variant={correct || item!.kind === "written" ? "primary" : "secondary"} onClick={next}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
