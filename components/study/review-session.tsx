"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Layers, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { Confetti } from "@/components/ui/confetti";
import { Sticker } from "@/components/ui/stickers";
import { AnkiImport } from "@/components/study/anki-import";
import { useProfile } from "@/lib/profile";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { addXp, XP } from "@/lib/xp";
import { review, previewInterval, isDue, isLearned, type CardState, type Grade } from "@/lib/srs";
import type { Deck, Flashcard } from "@/lib/study-types";
import type { SubjectSummary } from "@/lib/types";
import { cn, subjectStyle, todayISO } from "@/lib/utils";

/*
 * Flashcard review. Students choose exactly which decks (and which cards) go
 * into a session, how many new cards to add, and whether to follow the
 * schedule or cram everything. Structure from 21st.dev "Spaced Repetition
 * Flashcards" (@klyv-ui) and "Flashcard Deck" (@infiniterraetincelle).
 */
const GRADES: { g: Grade; label: string; key: string; cls: string }[] = [
  { g: "again", label: "Again", key: "1", cls: "bg-rag-red text-on-subject" },
  { g: "hard", label: "Hard", key: "2", cls: "bg-volt text-volt-ink" },
  { g: "good", label: "Good", key: "3", cls: "bg-band-sky text-ink" },
  { g: "easy", label: "Easy", key: "4", cls: "bg-violet text-violet-ink" },
];
const NEW_LIMITS = [10, 20, 50, 0] as const; // 0 = no limit
const MODES = [
  { id: "scheduled", label: "Due and new", hint: "Follows your spaced-repetition schedule" },
  { id: "due", label: "Due only", hint: "Just the cards you're about to forget" },
  { id: "cram", label: "Every card", hint: "All selected cards, ignoring the schedule" },
] as const;
type Mode = (typeof MODES)[number]["id"];

type QueueItem = Flashcard & { deck: Deck };

interface ReviewPrefs {
  decks: string[] | null; // null = every deck for my subjects
  excluded: string[]; // card ids switched off
  newLimit: number;
  mode: Mode;
}
const DEFAULT_PREFS: ReviewPrefs = { decks: null, excluded: [], newLimit: 20, mode: "scheduled" };

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function ReviewSession({ decks, subjects }: { decks: Deck[]; subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const [profile] = useProfile();
  const [states, setStates] = useStored<Record<string, CardState>>("cards", {});
  const [customDecks, setCustomDecks] = useStored<Deck[]>("custom-decks", []);
  const [prefs, setPrefs] = useStored<ReviewPrefs>("review-prefs", DEFAULT_PREFS);
  const [deckKey, setDeckKey] = useState<string | null>(null);
  const [queue, setQueue] = useState<QueueItem[] | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [pick, setPick] = useState<{ subject?: string; topic?: string }>({});
  const [showImport, setShowImport] = useState(false);

  useEffect(() => setDeckKey(new URLSearchParams(window.location.search).get("deck")), []);

  // Decks for my subjects, boards and set texts, plus anything I imported.
  const available = useMemo(() => {
    const ours = profile.subjects.length
      ? decks.filter((d) =>
          profile.subjects.some((s) => s.id === d.subject && (d.board === "all" || d.board === s.board)) &&
          (() => {
            const texts = profile.texts?.[d.subject];
            return !texts?.length || texts.includes(d.topic);
          })(),
        )
      : decks;
    return [...ours, ...customDecks];
  }, [decks, customDecks, profile.subjects, profile.texts]);

  // A ?deck= link (from a topic page) studies that deck alone.
  const linked = deckKey ? decks.find((d) => d.key === deckKey) ?? customDecks.find((d) => d.key === deckKey) : undefined;
  // Subject > topic > subtopic drill-down. The scope is whatever is open now.
  const chosen = useMemo(
    () =>
      linked
        ? [linked]
        : available.filter((d) => (!pick.subject || d.subject === pick.subject) && (!pick.topic || d.topic === pick.topic)),
    [linked, available, pick.subject, pick.topic],
  );
  const excluded = useMemo(() => new Set(prefs.excluded), [prefs.excluded]);

  const today = todayISO();
  const cardsIn = (list: Deck[]) => {
    const seen = new Set<string>();
    const out: QueueItem[] = [];
    list.forEach((d) =>
      d.cards.forEach((c) => {
        if (!seen.has(c.id) && !excluded.has(c.id)) {
          seen.add(c.id);
          out.push({ ...c, deck: d });
        }
      }),
    );
    return out;
  };

  const startWith = (list: Deck[]) => {
    const p = cardsIn(list);
    const d = p.filter((c) => isDue(states[c.id], today));
    const f = p.filter((c) => !states[c.id]);
    const n = prefs.newLimit ? Math.min(prefs.newLimit, f.length) : f.length;
    const q = prefs.mode === "cram" ? shuffle(p) : prefs.mode === "due" ? d : [...d, ...f.slice(0, n)];
    if (!q.length) return;
    setQueue(q);
    setFlipped(false);
    setDone(0);
    window.scrollTo({ top: 0 });
  };

  const current = queue?.[0];
  const rate = useCallback(
    (g: Grade) => {
      if (!current || !flipped) return;
      const next = review(states[current.id], g);
      setStates((s) => ({ ...s, [current.id]: next }));
      addXp(g === "again" ? 1 : XP.card, "Flashcard");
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
              <span className="text-sm font-bold opacity-70">{flipped ? "Answer" : "Question"}</span>
              <p className={cn("max-w-prose whitespace-pre-line text-balance", flipped ? "text-lg" : "text-2xl font-bold")}>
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


  // Overview: pick a subject, then a topic, then a subtopic (or study at any level).
  if (!available.length && !linked)
    return (
      <div className="flex flex-col gap-6">
        <EmptyState
          icon={<Layers />}
          title="No flashcards for your subjects yet"
          body="Decks are being added topic by topic. You can also import a deck from Anki."
          action={
            <Button variant="secondary" asChild>
              <Link href="/subjects">Browse subjects</Link>
            </Button>
          }
        />
        <section className="rounded-card border border-line bg-surface p-5">
          <h2 className="mb-4 text-xl">Import from Anki</h2>
          <AnkiImport subjects={subjects} mySubjects={profile.subjects.map((s) => s.id)} onImport={(d) => setCustomDecks((x) => [...x, d])} />
        </section>
      </div>
    );

  const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name ?? "My decks";
  const counts = (list: Deck[]) => {
    const p = cardsIn(list);
    return { total: p.length, due: p.filter((c) => isDue(states[c.id], today)).length, fresh: p.filter((c) => !states[c.id]).length };
  };
  const sizeOf = (list: Deck[]) => {
    const c = counts(list);
    const n = prefs.newLimit ? Math.min(prefs.newLimit, c.fresh) : c.fresh;
    return prefs.mode === "cram" ? c.total : prefs.mode === "due" ? c.due : c.due + n;
  };
  const group = <T,>(list: Deck[], by: (d: Deck) => T) => {
    const m = new Map<T, Deck[]>();
    list.forEach((d) => m.set(by(d), [...(m.get(by(d)) ?? []), d]));
    return [...m.entries()];
  };

  // One row in a drill-down list.
  const Row = ({ title, sub, list, onOpen }: { title: string; sub?: string; list: Deck[]; onOpen?: () => void }) => {
    const c = counts(list);
    const n = sizeOf(list);
    return (
      <li className="flex items-center gap-3 border-t border-hair px-4 py-3 first:border-t-0 sm:px-5">
        <button
          type="button"
          onClick={onOpen ?? (() => startWith(list))}
          className="flex min-h-12 flex-1 cursor-pointer flex-col items-start text-left"
        >
          <span className="font-bold">{title}</span>
          <span className="text-sm text-ink-soft">
            {sub ? `${sub}. ` : ""}
            {c.total} cards{c.due ? `, ${c.due} due` : ""}
            {c.fresh ? `, ${c.fresh} new` : ""}
          </span>
        </button>
        {onOpen && <ChevronRight className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />}
        <Button size="sm" variant={n ? "primary" : "secondary"} disabled={!n} onClick={() => startWith(list)} aria-label={`Study ${title}`}>
          {n ? `Study ${n}` : "Done"}
        </Button>
      </li>
    );
  };

  const all = counts(available);
  const inSubject = pick.subject ? available.filter((d) => d.subject === pick.subject) : [];
  const inTopic = pick.topic ? inSubject.filter((d) => d.topic === pick.topic) : [];

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ["Due today", all.due, "bg-volt"],
            ["New", all.fresh, "bg-band-sky"],
            ["Learned", cardsIn(available).filter((c) => isLearned(states[c.id])).length, "bg-band-lavender"],
            ["All cards", all.total, "bg-surface"],
          ] as const
        ).map(([label, n, bg]) => (
          <div key={label} className={cn("min-w-0 rounded-card border border-line p-3 sm:p-4", bg)}>
            <p className="text-sm font-bold">{label}</p>
            <p className="font-display text-2xl leading-none sm:text-4xl">{n.toLocaleString("en-GB")}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Session type">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={prefs.mode === m.id}
            title={m.hint}
            onClick={() => setPrefs((p) => ({ ...p, mode: m.id }))}
            className={cn("h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-bold", prefs.mode === m.id ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2")}
          >
            {m.label}
          </button>
        ))}
        {prefs.mode === "scheduled" && (
          <label className="ml-auto flex items-center gap-2 text-sm font-bold">
            New cards per session
            <select
              value={prefs.newLimit}
              onChange={(e) => setPrefs((p) => ({ ...p, newLimit: Number(e.target.value) }))}
              className="h-11 rounded-full border border-line bg-surface px-3 font-bold"
            >
              {NEW_LIMITS.map((n) => (
                <option key={n} value={n}>
                  {n === 0 ? "All" : n}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {linked ? (
        <div className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-band-lavender px-5 py-4">
          <p className="flex-1 font-bold">
            {subjectName(linked.subject)}: {linked.topicTitle}
            {linked.subtopic && linked.subtopic !== "Core cards" ? `, ${linked.subtopic}` : ""}
          </p>
          <Button size="sm" disabled={!sizeOf([linked])} onClick={() => startWith([linked])}>
            Study {sizeOf([linked])}
          </Button>
          <Button asChild size="sm" variant="secondary">
            <Link href="/review" onClick={() => setDeckKey(null)}>
              Choose other cards
            </Link>
          </Button>
        </div>
      ) : (
        <section aria-labelledby="pick-h" className="flex flex-col gap-4">
          <nav aria-label="Where you are" className="flex flex-wrap items-center gap-1 text-sm font-bold">
            <button type="button" onClick={() => setPick({})} className="min-h-11 cursor-pointer px-1 underline-offset-4 hover:underline">
              All subjects
            </button>
            {pick.subject && (
              <>
                <ChevronRight className="size-4" aria-hidden="true" />
                <button type="button" onClick={() => setPick({ subject: pick.subject })} className="min-h-11 cursor-pointer px-1 underline-offset-4 hover:underline">
                  {subjectName(pick.subject)}
                </button>
              </>
            )}
            {pick.topic && (
              <>
                <ChevronRight className="size-4" aria-hidden="true" />
                <span className="px-1">{inTopic[0]?.topicTitle}</span>
              </>
            )}
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="pick-h" className="text-2xl">
              {!pick.subject ? "Pick a subject" : !pick.topic ? "Pick a topic" : "Pick a subtopic"}
            </h2>
            <Button size="lg" disabled={!sizeOf(chosen)} onClick={() => startWith(chosen)}>
              {sizeOf(chosen)
                ? `Study ${!pick.subject ? "everything" : !pick.topic ? `all ${subjectName(pick.subject)}` : "this topic"}: ${sizeOf(chosen)}`
                : "Nothing to study here"}
            </Button>
          </div>

          {!pick.subject && (
            <ul className="overflow-hidden rounded-card border border-line bg-surface">
              {group(available, (d) => d.subject).map(([sid, list]) => (
                <Row key={sid} title={subjectName(sid)} list={list} onOpen={() => setPick({ subject: sid })} />
              ))}
            </ul>
          )}

          {pick.subject && !pick.topic && (
            <ul className="overflow-hidden rounded-card border border-line bg-surface" style={subjectStyle(pick.subject)}>
              {group(inSubject, (d) => d.topic).map(([tid, list]) => {
                const subs = new Set(list.map((d) => d.subtopic ?? d.topicTitle)).size;
                return (
                  <Row
                    key={tid}
                    title={list[0].topicTitle}
                    sub={subs > 1 ? `${subs} subtopics` : undefined}
                    list={list}
                    onOpen={subs > 1 ? () => setPick({ subject: pick.subject, topic: tid }) : undefined}
                  />
                );
              })}
            </ul>
          )}

          {pick.topic &&
            group(inTopic, (d) => d.group ?? "Cards").map(([g, list]) => (
              <section key={g} className="flex flex-col gap-2">
                {group(inTopic, (d) => d.group ?? "Cards").length > 1 && <h3 className="text-lg">{g}</h3>}
                <ul className="overflow-hidden rounded-card border border-line bg-surface">
                  {group(list, (d) => d.subtopic ?? d.topicTitle).map(([name, decksIn]) => (
                    <Row key={name} title={name} list={decksIn} />
                  ))}
                </ul>
              </section>
            ))}
          {pick.subject && (
            <p className="text-sm text-ink-soft">
              {[...new Set(inSubject.map((d) => d.source).filter(Boolean))].length > 0 &&
                `Includes community decks: ${[...new Set(inSubject.map((d) => d.source).filter(Boolean))].join(", ")}.`}
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="import-h" className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="import-h" className="text-xl">Import from Anki</h2>
            <p className="text-ink-soft">Add your own Anki deck. It uses the same memory schedule.</p>
          </div>
          <Button variant="secondary" size="sm" aria-expanded={showImport} onClick={() => setShowImport((v) => !v)}>
            <Upload /> {showImport ? "Hide" : "Import a deck"}
          </Button>
        </div>
        {showImport && <AnkiImport subjects={subjects} mySubjects={profile.subjects.map((s) => s.id)} onImport={(d) => setCustomDecks((x) => [...x, d])} />}
      </section>
    </div>
  );
}
