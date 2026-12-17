"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Layers, RotateCcw, Search, Trash2, Upload } from "lucide-react";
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
  const [filter, setFilter] = useState("");
  const [openDeck, setOpenDeck] = useState<string | null>(null);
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
  const chosenKeys = linked ? [linked.key] : (prefs.decks ?? available.map((d) => d.key));
  const chosen = useMemo(
    () => (linked ? [linked] : available.filter((d) => chosenKeys.includes(d.key))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [linked, available, chosenKeys.join("|")],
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
  const pool = useMemo(() => cardsIn(chosen), [chosen, excluded]); // eslint-disable-line react-hooks/exhaustive-deps
  const due = pool.filter((c) => isDue(states[c.id], today));
  const fresh = pool.filter((c) => !states[c.id]);
  const learned = pool.filter((c) => isLearned(states[c.id])).length;
  const newCount = prefs.newLimit ? Math.min(prefs.newLimit, fresh.length) : fresh.length;
  const sessionSize = prefs.mode === "cram" ? pool.length : prefs.mode === "due" ? due.length : due.length + newCount;

  const start = () => {
    const q =
      prefs.mode === "cram" ? shuffle(pool) : prefs.mode === "due" ? due : [...due, ...fresh.slice(0, newCount)];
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

  // Overview: choose decks and cards, then start.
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

  const setKeys = (keys: string[]) => setPrefs((p) => ({ ...p, decks: keys }));
  const toggleDeck = (key: string) => setKeys(chosenKeys.includes(key) ? chosenKeys.filter((k) => k !== key) : [...chosenKeys, key]);
  const toggleCard = (id: string) =>
    setPrefs((p) => ({ ...p, excluded: p.excluded.includes(id) ? p.excluded.filter((x) => x !== id) : [...p.excluded, id] }));
  const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name ?? "Other decks";

  const q = filter.trim().toLowerCase();
  const shown = available.filter((d) => !q || d.topicTitle.toLowerCase().includes(q) || subjectName(d.subject).toLowerCase().includes(q));
  const groups = Array.from(new Set<string>(shown.map((d) => d.subject))).map((sid: string) => ({ sid, decks: shown.filter((d) => d.subject === sid) }));

  const forecast = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const day = todayISO(d);
    return { day, n: pool.filter((c) => states[c.id] && (i === 0 ? states[c.id].due <= day : states[c.id].due === day)).length };
  });
  const max = Math.max(1, ...forecast.map((f) => f.n));

  return (
    <div className="flex flex-col gap-8 pb-24 lg:pb-0">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ["Due today", due.length, "bg-volt"],
            ["New", fresh.length, "bg-band-sky"],
            ["Learned", learned, "bg-band-lavender"],
            ["Selected", pool.length, "bg-surface"],
          ] as const
        ).map(([label, n, bg]) => (
          <div key={label} className={cn("rounded-card border border-line p-4", bg)}>
            <p className="text-sm font-bold">{label}</p>
            <p className="font-display text-4xl leading-none">{n}</p>
          </div>
        ))}
      </div>

      {linked ? (
        <div className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-band-lavender px-5 py-4">
          <p className="flex-1 font-bold">
            Studying one deck: {subjectName(linked.subject)}, {linked.topicTitle}
          </p>
          <Button asChild size="sm" variant="secondary">
            <Link href="/review" onClick={() => setDeckKey(null)}>
              Choose decks instead
            </Link>
          </Button>
        </div>
      ) : (
        <section aria-labelledby="decks-h" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="decks-h" className="text-2xl">Choose your decks</h2>
              <p className="text-ink-soft">
                {chosen.length} of {available.length} decks selected. Open a deck to switch single cards on or off.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setKeys(available.map((d) => d.key))}>
                Select all
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setKeys([])}>
                Clear
              </Button>
            </div>
          </div>
          <label className="relative max-w-md">
            <span className="sr-only">Search decks</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search decks, e.g. cells or Macbeth"
              className="h-12 w-full rounded-full border border-line bg-surface pl-12 pr-4 text-base font-medium"
            />
          </label>

          {groups.length === 0 && <p className="text-ink-soft">No decks match “{filter}”.</p>}
          {groups.map(({ sid, decks: list }) => {
            const allOn = list.every((d) => chosenKeys.includes(d.key));
            return (
              <section key={sid} style={subjectStyle(sid)} aria-label={subjectName(sid)} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-lg">
                    <span className="size-4 rounded-full border border-line bg-subject" aria-hidden="true" />
                    {subjectName(sid)}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setKeys(allOn ? chosenKeys.filter((k) => !list.some((d) => d.key === k)) : Array.from(new Set<string>([...chosenKeys, ...list.map((d) => d.key)])))
                    }
                    className="min-h-11 cursor-pointer px-2 text-sm font-bold underline underline-offset-4"
                  >
                    {allOn ? `Clear ${subjectName(sid)}` : `Select all ${subjectName(sid)}`}
                  </button>
                </div>
                <ul className="overflow-hidden rounded-card border border-line bg-surface">
                  {list.map((d) => {
                    const on = chosenKeys.includes(d.key);
                    const dDue = d.cards.filter((c) => !excluded.has(c.id) && isDue(states[c.id], today)).length;
                    const dNew = d.cards.filter((c) => !excluded.has(c.id) && !states[c.id]).length;
                    const off = d.cards.filter((c) => excluded.has(c.id)).length;
                    const open = openDeck === d.key;
                    const custom = d.key.startsWith("custom/");
                    return (
                      <li key={d.key} className="border-t border-hair first:border-t-0">
                        <div className="flex items-center gap-3 px-4 py-2 sm:px-5">
                          <label className="flex min-h-12 flex-1 cursor-pointer items-center gap-3">
                            <input type="checkbox" checked={on} onChange={() => toggleDeck(d.key)} className="size-5 shrink-0 accent-[var(--violet)]" />
                            <span className="flex min-w-0 flex-col">
                              <span className="font-bold">{d.topicTitle}</span>
                              <span className="text-sm text-ink-soft">
                                {d.cards.length} cards
                                {dDue ? `, ${dDue} due` : ""}
                                {dNew ? `, ${dNew} new` : ""}
                                {off ? `, ${off} switched off` : ""}
                                {custom ? ", imported" : ""}
                              </span>
                            </span>
                          </label>
                          {custom && (
                            <button
                              type="button"
                              aria-label={`Delete ${d.topicTitle}`}
                              onClick={() => {
                                if (window.confirm(`Delete the imported deck “${d.topicTitle}”? Its review history is kept.`))
                                  setCustomDecks((x) => x.filter((y) => y.key !== d.key));
                              }}
                              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-surface-2"
                            >
                              <Trash2 className="size-5" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-label={`${open ? "Hide" : "Show"} cards in ${d.topicTitle}`}
                            onClick={() => setOpenDeck(open ? null : d.key)}
                            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-surface-2"
                          >
                            <ChevronDown className={cn("size-5 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
                          </button>
                        </div>
                        {open && (
                          <ul className="flex max-h-96 flex-col overflow-y-auto border-t border-hair bg-paper px-4 py-2 sm:px-5">
                            {d.cards.map((c) => (
                              <li key={c.id}>
                                <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
                                  <input type="checkbox" checked={!excluded.has(c.id)} onChange={() => toggleCard(c.id)} className="mt-0.5 size-5 shrink-0 accent-[var(--violet)]" />
                                  <span className="flex flex-col">
                                    <span className="font-medium">{c.front}</span>
                                    <span className="text-sm text-ink-soft">{isLearned(states[c.id]) ? "Learned" : states[c.id] ? `Next ${states[c.id].due}` : "New"}</span>
                                  </span>
                                </label>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </section>
      )}

      <section aria-labelledby="session-h" className="flex flex-col gap-5 rounded-card border border-line bg-band-sky p-5">
        <h2 id="session-h" className="text-2xl">Session</h2>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 font-bold">What to study</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {MODES.map((m) => {
              const on = prefs.mode === m.id;
              return (
                <label
                  key={m.id}
                  className={cn(
                    "flex min-h-16 cursor-pointer flex-col justify-center rounded-card border border-line px-4 py-3",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2",
                  )}
                >
                  <input type="radio" name="mode" className="sr-only" checked={on} onChange={() => setPrefs((p) => ({ ...p, mode: m.id }))} />
                  <span className="font-bold">{m.label}</span>
                  <span className={cn("text-sm", on ? "opacity-80" : "text-ink-soft")}>{m.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {prefs.mode === "scheduled" && (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 font-bold">New cards this session</legend>
            <div className="flex flex-wrap gap-2">
              {NEW_LIMITS.map((n) => {
                const on = prefs.newLimit === n;
                return (
                  <label
                    key={n}
                    className={cn(
                      "inline-flex h-11 cursor-pointer items-center rounded-full border border-line px-5 font-bold",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                      on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2",
                    )}
                  >
                    <input type="radio" name="newLimit" className="sr-only" checked={on} onChange={() => setPrefs((p) => ({ ...p, newLimit: n }))} />
                    {n === 0 ? "All" : n}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        <div className="sticky bottom-24 z-10 -mx-1 flex flex-wrap items-center gap-3 rounded-full lg:static">
          <Button size="lg" onClick={start} disabled={!sessionSize}>
            {sessionSize ? `Start: ${sessionSize} card${sessionSize === 1 ? "" : "s"}` : "Nothing to study"}
          </Button>
          {!sessionSize && pool.length > 0 && (
            <p className="text-sm font-medium">Nothing is due. Pick “Every card” to cram, or add more decks.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="import-h" className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="import-h" className="text-xl">Import from Anki</h2>
            <p className="text-ink-soft">Use any Anki deck alongside ours, with the same memory schedule.</p>
          </div>
          <Button variant="secondary" size="sm" aria-expanded={showImport} onClick={() => setShowImport((v) => !v)}>
            <Upload /> {showImport ? "Hide" : "Import a deck"}
          </Button>
        </div>
        {showImport && (
          <AnkiImport
            subjects={subjects}
            mySubjects={profile.subjects.map((s) => s.id)}
            onImport={(d) => {
              setCustomDecks((x) => [...x, d]);
              if (prefs.decks) setKeys([...chosenKeys, d.key]);
            }}
          />
        )}
      </section>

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
          <RotateCcw className="size-4" aria-hidden="true" /> Your decks, choices and card schedules are saved on this device.
        </p>
      )}
    </div>
  );
}
