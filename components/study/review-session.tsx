"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { Confetti } from "@/components/ui/confetti";
import { Sticker } from "@/components/ui/stickers";
import { useProfile } from "@/lib/profile";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { logActivity } from "@/lib/activity";
import { review, previewInterval, isDue, isLearned, type CardState, type Grade } from "@/lib/srs";
import type { Deck, Flashcard } from "@/lib/study-types";
import type { SubjectSummary } from "@/lib/types";
import { cn, subjectStyle, todayISO } from "@/lib/utils";

/*
 * Flashcard review. Structure from 21st.dev "Spaced Repetition Flashcards"
 * (@klyv-ui: due / new / learned tiles and a 14-day forecast) and
 * "Flashcard Deck" (@infiniterraetincelle: Space flips, number keys rate).
 */
const NEW_PER_SESSION = 15;
const GRADES: { g: Grade; label: string; key: string; cls: string }[] = [
  { g: "again", label: "Again", key: "1", cls: "bg-rag-red text-on-subject" },
  { g: "hard", label: "Hard", key: "2", cls: "bg-volt text-volt-ink" },
  { g: "good", label: "Good", key: "3", cls: "bg-band-sky text-ink" },
  { g: "easy", label: "Easy", key: "4", cls: "bg-violet text-violet-ink" },
];

type QueueItem = Flashcard & { deck: Deck };

export function ReviewSession({ decks, subjects }: { decks: Deck[]; subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const [profile] = useProfile();
  const [states, setStates] = useStored<Record<string, CardState>>("cards", {});
  const [deckKey, setDeckKey] = useState<string | null>(null);
  const [queue, setQueue] = useState<QueueItem[] | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => setDeckKey(new URLSearchParams(window.location.search).get("deck")), []);

  // Which decks count: one chosen deck, else every deck for the student's subjects and boards.
  const scope = useMemo(() => {
    if (deckKey) return decks.filter((d) => d.key === deckKey);
    if (!profile.subjects.length) return decks;
    return decks.filter((d) =>
      profile.subjects.some((s) => s.id === d.subject && (d.board === "all" || d.board === s.board)),
    );
  }, [decks, deckKey, profile.subjects]);

  const allCards = useMemo(() => {
    const seen = new Set<string>();
    const out: QueueItem[] = [];
    scope.forEach((d) =>
      d.cards.forEach((c) => {
        if (!seen.has(c.id)) {
          seen.add(c.id);
          out.push({ ...c, deck: d });
        }
      }),
    );
    return out;
  }, [scope]);

  const today = todayISO();
  const due = allCards.filter((c) => isDue(states[c.id], today));
  const fresh = allCards.filter((c) => !states[c.id]);
  const learned = allCards.filter((c) => isLearned(states[c.id])).length;

  const forecast = useMemo(() => {
    const days = Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return todayISO(d);
    });
    return days.map((day, i) => ({
      day,
      n: allCards.filter((c) => {
        const s = states[c.id];
        return s && (i === 0 ? s.due <= day : s.due === day);
      }).length,
    }));
  }, [allCards, states]);

  const start = () => {
    setQueue([...due, ...fresh.slice(0, deckKey ? fresh.length : NEW_PER_SESSION)]);
    setFlipped(false);
    setDone(0);
  };

  const current = queue?.[0];
  const rate = useCallback(
    (g: Grade) => {
      if (!current || !flipped) return;
      const next = review(states[current.id], g);
      setStates((s) => ({ ...s, [current.id]: next }));
      logActivity();
      setDone((n) => n + 1);
      setFlipped(false);
      // "Again" puts the card back near the end of this session.
      setQueue((q) => (q ? (g === "again" ? [...q.slice(1), q[0]] : q.slice(1)) : q));
    },
    [current, flipped, states, setStates],
  );

  useEffect(() => {
    if (!queue) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,select")) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
      const g = GRADES.find((x) => x.key === e.key);
      if (g) rate(g.g);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [queue, rate]);

  if (!hydrated) return <Skeleton className="h-96" />;

  const deckName = deckKey ? scope[0] && `${subjects.find((s) => s.id === scope[0].subject)?.name}: ${scope[0].topicTitle}` : null;

  // Session finished.
  if (queue && !current)
    return (
      <div className="flex flex-col items-center gap-5 rounded-hero border border-line bg-band-lavender px-6 py-14 text-center">
        <Confetti />
        <Sticker kind="check" color="violet" size={88} rotate={-8} />
        <h2 className="text-3xl">Session done</h2>
        <p className="max-w-md text-ink-soft">
          You reviewed {done} card{done === 1 ? "" : "s"}. Cards you found hard will come back sooner.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => setQueue(null)}>Back to overview</Button>
          <Button variant="secondary" asChild>
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    );

  // Studying.
  if (queue && current) {
    const s = states[current.id];
    const sub = subjects.find((x) => x.id === current.deck.subject);
    return (
      <div style={subjectStyle(current.deck.subject)} className="mx-auto flex w-full max-w-2xl flex-col gap-5">
        <div className="flex items-center justify-between gap-3 text-sm font-bold">
          <span>
            {sub?.name} · {current.deck.topicTitle}
          </span>
          <span aria-live="polite">{queue.length} left</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full border border-line bg-surface">
          <div className="h-full bg-violet transition-[width]" style={{ width: `${(done / (done + queue.length)) * 100}%` }} />
        </div>

        <button
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? "Show the question" : "Show the answer"}
          className="relative min-h-72 w-full cursor-pointer [perspective:1200px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={flipped ? "back" : "front"}
              initial={reduce ? { opacity: 0 } : { rotateY: flipped ? -90 : 90, opacity: 0.6 }}
              animate={reduce ? { opacity: 1 } : { rotateY: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { rotateY: flipped ? 90 : -90, opacity: 0.6 }}
              transition={{ duration: reduce ? 0.12 : 0.22, ease: "easeOut" }}
              className={cn(
                "flex min-h-72 flex-col items-center justify-center gap-4 rounded-hero border border-line p-8 text-center",
                flipped ? "bg-surface" : "bg-subject text-on-subject",
              )}
            >
              <span className="text-xs font-bold uppercase tracking-[0.032em] opacity-70">{flipped ? "Answer" : "Question"}</span>
              <p className={cn("max-w-prose text-balance", flipped ? "text-lg" : "text-2xl font-bold")}>
                {flipped ? current.back : current.front}
              </p>
            </motion.div>
          </AnimatePresence>
        </button>

        {flipped ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="How well did you know it?">
            {GRADES.map(({ g, label, key, cls }) => (
              <button
                key={g}
                onClick={() => rate(g)}
                className={cn("flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-full border border-line font-bold active:scale-[0.97]", cls)}
              >
                {label}
                <span className="text-xs font-medium opacity-80">
                  {previewInterval(s, g)} · key {key}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <Button size="lg" onClick={() => setFlipped(true)}>
            Show answer
          </Button>
        )}
        <p className="hidden text-center text-sm text-ink-soft sm:block">Space flips the card. Keys 1 to 4 rate it.</p>
      </div>
    );
  }

  // Overview.
  if (!allCards.length)
    return (
      <EmptyState
        icon={<Layers />}
        title="No flashcards for your subjects yet"
        body="Decks are being added topic by topic. Biology, Chemistry, Physics, Maths and English already have them."
        action={
          <Button variant="secondary" asChild>
            <Link href="/subjects">Browse subjects</Link>
          </Button>
        }
      />
    );

  const max = Math.max(1, ...forecast.map((f) => f.n));
  const toStudy = due.length + Math.min(fresh.length, deckKey ? fresh.length : NEW_PER_SESSION);
  return (
    <div className="flex flex-col gap-6">
      {deckName && (
        <p className="font-bold">
          Deck: {deckName}{" "}
          <Link href="/review" className="ml-2 text-sm underline underline-offset-4">
            Review all my subjects instead
          </Link>
        </p>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Due today", due.length, "bg-volt"],
          ["New", fresh.length, "bg-band-sky"],
          ["Learned", learned, "bg-band-lavender"],
          ["In your decks", allCards.length, "bg-surface"],
        ].map(([label, n, bg]) => (
          <div key={label as string} className={cn("rounded-card border border-line p-4", bg as string)}>
            <p className="text-sm font-bold">{label}</p>
            <p className="font-display text-4xl leading-none">{n}</p>
          </div>
        ))}
      </div>

      <Card tone="sky" className="flex flex-col items-start gap-4">
        <h2 className="text-2xl">{toStudy ? `${toStudy} cards ready` : "All caught up"}</h2>
        <p className="text-ink-soft">
          {toStudy
            ? `${due.length} due for review and ${Math.min(fresh.length, deckKey ? fresh.length : NEW_PER_SESSION)} new. Rate each one honestly so the hard ones come back sooner.`
            : "Nothing is due. Come back tomorrow, or start a new deck from a subject page."}
        </p>
        {toStudy > 0 && (
          <Button size="lg" onClick={start}>
            Start reviewing
          </Button>
        )}
      </Card>

      <section aria-labelledby="forecast" className="flex flex-col gap-3">
        <h2 id="forecast" className="text-lg">Reviews over the next 14 days</h2>
        <ol className="flex h-36 items-end gap-1.5 rounded-card border border-line bg-surface p-4">
          {forecast.map((f, i) => (
            <li key={f.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-xs font-bold">{f.n || ""}</span>
              <span
                className={cn("w-full rounded-t-md border border-line", i === 0 ? "bg-violet" : "bg-band-sky")}
                style={{ height: `${(f.n / max) * 70}%`, minHeight: f.n ? 6 : 2 }}
              />
              <span className="sr-only">
                {f.day}: {f.n} cards
              </span>
            </li>
          ))}
        </ol>
        <p className="flex justify-between text-xs text-ink-soft">
          <span>Today</span>
          <span>In two weeks</span>
        </p>
      </section>

      {Object.keys(states).length > 0 && (
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <RotateCcw className="size-4" aria-hidden="true" /> Your card schedules are saved on this device.
        </p>
      )}
    </div>
  );
}
