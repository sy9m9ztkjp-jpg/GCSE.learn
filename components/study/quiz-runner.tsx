"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, X, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { Confetti } from "@/components/ui/confetti";
import { Sticker } from "@/components/ui/stickers";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { logActivity } from "@/lib/activity";
import { addXp, XP } from "@/lib/xp";
import type { Deck, QuizResult } from "@/lib/study-types";
import type { SubjectSummary } from "@/lib/types";
import { cn, subjectStyle, todayISO } from "@/lib/utils";

/** Seeded shuffle, so a quiz is stable while you take it. */
function shuffle<T>(arr: T[], seed: number) {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Multiple-choice quiz built from a flashcard deck: the prompt is the card's
 * front, the right option is its back, and the wrong options are answers to
 * other cards in the same topic, so every distractor is plausible.
 */
export function QuizRunner({ decks, subjects }: { decks: Deck[]; subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const [results, setResults] = useStored<Record<string, QuizResult>>("quiz", {});
  const [deckKey, setDeckKey] = useState<string | null>(null);
  const [seed, setSeed] = useState(1);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setDeckKey(new URLSearchParams(window.location.search).get("deck"));
    setSeed(Math.floor(Math.random() * 100000) + 1);
  }, []);

  const deck = decks.find((d) => d.key === deckKey);
  const questions = useMemo(() => {
    if (!deck || deck.cards.length < 4) return [];
    return shuffle(deck.cards, seed)
      .slice(0, 10)
      .map((c, n) => {
        const wrong = shuffle(deck.cards.filter((x) => x.id !== c.id && x.back !== c.back), seed + n).slice(0, 3);
        const options = shuffle([c.back, ...wrong.map((w) => w.back)], seed * 7 + n);
        return { prompt: c.front, options, answer: options.indexOf(c.back) };
      });
  }, [deck, seed]);

  useEffect(() => {
    if (!deck) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (picked === null && n >= 1 && n <= 4) choose(n - 1);
      if (picked !== null && e.key === "Enter") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!hydrated || deckKey === null) return <Skeleton className="h-96" />;
  if (!deck || !questions.length)
    return (
      <EmptyState
        icon={<ListChecks />}
        title="Pick a quiz from a subject page"
        body="Every topic with flashcards has a quick quiz. Open a subject and choose the Quizzes tab."
        action={
          <Button variant="secondary" asChild>
            <Link href="/subjects">Browse subjects</Link>
          </Button>
        }
      />
    );

  const subjectName = subjects.find((s) => s.id === deck.subject)?.name;
  const finished = i >= questions.length;
  const q = questions[i];

  function choose(n: number) {
    if (picked !== null) return;
    setPicked(n);
    if (n === questions[i].answer) {
      setScore((s) => s + 1);
      addXp(XP.quizCorrect, "Quiz");
    }
  }
  function next() {
    if (i + 1 >= questions.length) {
      const total = questions.length;
      const final = score;
      setResults((r) => ({
        ...r,
        [deck!.key]: { best: Math.max(final, r[deck!.key]?.best ?? 0), last: final, total, at: todayISO() },
      }));
      logActivity();
    }
    setI((x) => x + 1);
    setPicked(null);
  }
  const restart = () => {
    setSeed((s) => s + 1);
    setI(0);
    setScore(0);
    setPicked(null);
  };

  if (finished) {
    const pct = score / questions.length;
    return (
      <div style={subjectStyle(deck.subject)} className="flex flex-col items-center gap-5 rounded-hero border border-line bg-subject px-6 py-14 text-center text-on-subject">
        {pct >= 0.8 && <Confetti />}
        <Sticker kind={pct >= 0.8 ? "star" : pct >= 0.5 ? "bolt" : "bulb"} color={pct >= 0.8 ? "sun" : "white"} size={88} rotate={-10} />
        <p className="font-display text-7xl leading-none">
          {score}/{questions.length}
        </p>
        <p className="max-w-md text-lg">
          {pct === 1 ? "Perfect. Every answer right." : pct >= 0.8 ? "Brilliant work." : pct >= 0.5 ? "Good going. Review the ones you missed." : "Read the notes, then try again. It sticks the second time."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={restart}>Try again</Button>
          <Button variant="secondary" asChild>
            <Link href={`/review?deck=${encodeURIComponent(deck.key)}`}>Study the flashcards</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`/subjects/${deck.subject}`}>Back to {subjectName}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div style={subjectStyle(deck.subject)} className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <div className="flex items-center justify-between gap-3 text-sm font-bold">
        <span>
          {subjectName} · {deck.topicTitle}
        </span>
        <span>
          Question {i + 1} of {questions.length}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full border border-line bg-surface">
        <div className="h-full bg-violet transition-[width]" style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <div className="rounded-hero border border-line bg-subject p-8 text-on-subject">
        <h2 className="text-2xl">{q.prompt}</h2>
      </div>
      <ul className="flex flex-col gap-3" aria-label="Answers">
        {q.options.map((o, n) => {
          const isRight = picked !== null && n === q.answer;
          const isWrong = picked === n && n !== q.answer;
          return (
            <li key={n}>
              <button
                onClick={() => choose(n)}
                disabled={picked !== null}
                aria-describedby={picked !== null ? "feedback" : undefined}
                className={cn(
                  "flex min-h-14 w-full cursor-pointer items-start gap-3 rounded-card border border-line px-4 py-3 text-left transition-colors disabled:cursor-default",
                  picked === null && "bg-surface hover:bg-surface-2",
                  isRight && "bg-violet text-violet-ink",
                  isWrong && "bg-rag-red text-on-subject",
                  picked !== null && !isRight && !isWrong && "bg-surface opacity-60",
                )}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-current text-sm font-bold">
                  {isRight ? <Check className="size-4" aria-hidden="true" /> : isWrong ? <X className="size-4" aria-hidden="true" /> : n + 1}
                </span>
                <span>{o}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {picked !== null && (
        <div id="feedback" role="status" className="flex flex-col items-start gap-3 rounded-card border border-line bg-surface p-5">
          <p className="font-bold">{picked === q.answer ? "Correct." : "Not quite."}</p>
          <p className="text-ink-soft">
            {q.prompt} <span className="font-bold text-ink">{q.options[q.answer]}</span>
          </p>
          <Button onClick={next}>{i + 1 < questions.length ? "Next question" : "See my score"}</Button>
        </div>
      )}
      <p className="hidden text-center text-sm text-ink-soft sm:block">Keys 1 to 4 pick an answer. Enter moves on.</p>
    </div>
  );
}
