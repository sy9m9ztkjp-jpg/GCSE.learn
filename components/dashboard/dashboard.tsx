"use client";

import Link from "next/link";
import { ArrowRight, Check, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Skeleton } from "@/components/ui/states";
import { Marquee } from "@/components/ui/marquee";
import { Sticker, StickerCluster, type StickerKind } from "@/components/ui/stickers";
import { useProfile } from "@/lib/profile";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { useRag, progressPct, type RecentVisit } from "@/lib/progress";
import { streakFrom, logActivity } from "@/lib/activity";
import { myExams, type CustomExam, type Session } from "@/lib/planner";
import { EXAM_SERIES } from "@/config/exams";
import type { CardState } from "@/lib/srs";
import type { QuizResult } from "@/lib/study-types";
import type { TopicIndexItem } from "@/lib/content-types";
import type { SubjectSummary } from "@/lib/types";
import { cn, daysUntil, subjectStyle, todayISO } from "@/lib/utils";

export interface DashboardStats {
  questions: number;
  flashcards: number;
  subjects: number;
  notes: number;
}

export function Dashboard({
  subjects,
  topics,
  deckCards,
  stats,
}: {
  subjects: SubjectSummary[];
  topics: TopicIndexItem[];
  deckCards: { subject: string; board: string; ids: string[] }[];
  stats: DashboardStats;
}) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [rag] = useRag();
  const [cards] = useStored<Record<string, CardState>>("cards", {});
  const [quiz] = useStored<Record<string, QuizResult>>("quiz", {});
  const [recent] = useStored<RecentVisit[]>("recent", []);
  const [activity] = useStored<string[]>("activity", []);
  const [sessions, setSessions] = useStored<Session[]>("plan-sessions", []);
  const [custom] = useStored<CustomExam[]>("custom-exams", []);

  if (!hydrated)
    return (
      <div className="flex flex-col gap-6" aria-busy="true">
        <Skeleton className="h-72 rounded-hero" />
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    );

  if (!profile.onboarded) return <Welcome stats={stats} />;

  const today = todayISO();
  const name = (id: string) => subjects.find((s) => s.id === id)?.name ?? id;
  const mineTopics = topics.filter((t) => profile.subjects.some((s) => s.id === t.subject && s.board === t.board));
  const exams = myExams(profile, custom).filter((e) => e.date >= today);
  const daysToFirst = daysUntil(exams[0]?.date ?? EXAM_SERIES.firstExam);
  const myCardIds = deckCards
    .filter((d) => profile.subjects.some((s) => s.id === d.subject && (d.board === "all" || d.board === s.board)))
    .flatMap((d) => d.ids);
  const due = new Set(myCardIds.filter((id) => cards[id] && cards[id].due <= today)).size;
  const streak = streakFrom(activity);
  const todays = sessions.filter((s) => s.date === today);
  const last = recent[0];

  // Weakest first: red, then amber, then unrated topics with a quiz score under 60%.
  const quizWeak = (t: TopicIndexItem) => {
    const r = quiz[t.key] ?? quiz[`${t.subject}/all/${t.topic}`];
    return r ? r.best / r.total < 0.6 : false;
  };
  const weakest = [
    ...mineTopics.filter((t) => rag[t.key] === "red"),
    ...mineTopics.filter((t) => rag[t.key] === "amber"),
    ...mineTopics.filter((t) => !rag[t.key] && quizWeak(t)),
  ].slice(0, 6);

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return todayISO(d);
  });

  return (
    <div className="flex flex-col gap-8">
      <section className="relative -mx-4 -mt-6 flex flex-col gap-6 overflow-hidden border-b border-line bg-band-sky px-4 pb-8 pt-8 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-0 lg:rounded-hero lg:border lg:p-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[clamp(3.5rem,12vw,9rem)] lowercase">{profile.name ? `hi ${profile.name}.` : "let's go."}</h1>
          <StickerCluster className="hidden sm:flex" stickers={[["rocket", "ember"], ["star", "sun"], ["book", "lavender"]]} />
        </div>
        <p className="max-w-xl text-lg font-medium">
          {daysToFirst > 0 ? `${daysToFirst} days until your first exam.` : "Exam season is here. You've got this."}{" "}
          {due > 0 ? `${due} flashcards are ready for review.` : "Your flashcards are all caught up."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={last ? last.href : "/subjects"}>
              {last ? `Continue: ${last.title}` : "Start a topic"} <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant={due ? "violet" : "secondary"}>
            <Link href="/review">{due ? `Review ${due} cards` : "Review flashcards"}</Link>
          </Button>
        </div>
      </section>

      <div className="-mx-4 sm:-mx-6 lg:mx-0 lg:overflow-hidden lg:rounded-full">
        <Marquee
          items={[
            `${Math.max(0, daysToFirst)} days to go`,
            `${streak}-day streak`,
            `${due} cards due`,
            `${stats.questions.toLocaleString("en-GB")} practice questions`,
            ...profile.subjects.map((s) => name(s.id)),
          ]}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_1.4fr_1fr]">
        <section aria-labelledby="streak-h" className="flex flex-col gap-3 rounded-card border border-line bg-volt p-5 text-volt-ink">
          <h2 id="streak-h" className="flex items-center gap-2 text-base text-volt-ink">
            <Flame className="size-5" aria-hidden="true" /> Study streak
          </h2>
          <p className="font-display text-7xl leading-[0.8]">{streak}</p>
          <p className="font-bold">{streak === 1 ? "day" : "days"} in a row</p>
          <ol className="mt-auto flex gap-1.5" aria-label="Last 7 days">
            {week.map((d) => {
              const on = activity.includes(d);
              return (
                <li key={d} className="flex flex-1 flex-col items-center gap-1">
                  <span className={cn("grid size-7 place-items-center rounded-full border border-black", on ? "bg-black text-white" : "bg-white")}>
                    {on && <Check className="size-3.5" aria-hidden="true" />}
                  </span>
                  <span className="text-[0.7rem] font-bold">{new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "narrow" })}</span>
                  <span className="sr-only">{on ? "studied" : "no study"}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="today-h" className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 id="today-h" className="text-base">
              Today's plan
            </h2>
            <Link href="/planner" className="text-sm font-bold underline-offset-4 hover:underline">
              Planner
            </Link>
          </div>
          {todays.length === 0 ? (
            <div className="flex flex-1 flex-col items-start justify-center gap-3">
              <p className="text-ink-soft">Nothing planned for today yet.</p>
              <Button asChild size="sm" variant="secondary">
                <Link href="/planner">Plan my week</Link>
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {todays.map((s) => (
                <li key={s.id} className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSessions((all) => all.map((x) => (x.id === s.id ? { ...x, done: !x.done } : x)));
                      if (!s.done) logActivity();
                    }}
                    aria-pressed={s.done}
                    aria-label={s.done ? `Mark ${s.title} as not done` : `Mark ${s.title} as done`}
                    className={cn("grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line", s.done ? "bg-violet text-violet-ink" : "bg-surface")}
                  >
                    {s.done && <Check className="size-4" aria-hidden="true" />}
                  </button>
                  {s.href ? (
                    <Link href={s.href} className={cn("flex-1 font-bold underline-offset-4 hover:underline", s.done && "text-ink-soft line-through")}>
                      {s.title}
                    </Link>
                  ) : (
                    <span className={cn("flex-1 font-bold", s.done && "text-ink-soft line-through")}>{s.title}</span>
                  )}
                  <span className="text-sm text-ink-soft">{s.subject === "review" ? "" : name(s.subject)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="exams-h" className="flex flex-col gap-3 rounded-card border border-line bg-band-lavender p-5">
          <h2 id="exams-h" className="text-base">
            Coming up
          </h2>
          {exams.length === 0 ? (
            <p className="text-ink-soft">Add your exams in the planner.</p>
          ) : (
            <ol className="flex flex-col gap-2">
              {exams.slice(0, 4).map((e) => (
                <li key={e.id} className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{name(e.subject)}</span>
                    <span className="block truncate text-sm text-ink-soft">{e.paper}</span>
                  </span>
                  <span className="shrink-0 font-display text-2xl leading-none">{daysUntil(e.date)}d</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <section aria-labelledby="weak-h" className="flex flex-col gap-4">
        <h2 id="weak-h" className="text-2xl">
          Your weakest topics
        </h2>
        {weakest.length === 0 ? (
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-dashed border-line p-5">
            <Sticker kind="bulb" color="sun" size={48} rotate={-8} />
            <p className="flex-1 text-ink-soft">
              Rate topics red, amber or green on each topic page, or on a subject's Progress tab. The ones that need work show up here first.
            </p>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {weakest.map((t) => (
              <li key={t.key} style={subjectStyle(t.subject)}>
                <Link href={t.href} className="flex h-full items-center gap-3 rounded-card border border-line bg-surface p-4 hover:bg-surface-2">
                  <span className="h-10 w-1.5 shrink-0 rounded-full bg-subject" aria-hidden="true" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-bold">{t.title}</span>
                    <span className="text-sm text-ink-soft">{name(t.subject)}</span>
                  </span>
                  <Badge tone={rag[t.key] === "red" ? "red" : rag[t.key] === "amber" ? "amber" : "neutral"}>
                    {rag[t.key] === "red" ? "Not yet" : rag[t.key] === "amber" ? "Getting there" : "Low quiz score"}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="subjects-h" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-3">
          <h2 id="subjects-h" className="text-2xl">
            Your subjects
          </h2>
          <Link href="/settings" className="text-sm font-bold underline-offset-4 hover:underline">
            Edit subjects
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {profile.subjects.map(({ id, board }) => {
            const keys = mineTopics.filter((t) => t.subject === id).map((t) => t.key);
            return (
              <li key={id} style={subjectStyle(id)}>
                <Link
                  href={`/subjects/${id}`}
                  className="flex h-full items-center gap-4 rounded-card border border-line bg-subject p-4 text-on-subject transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="truncate text-lg font-bold">{name(id)}</span>
                    <span className="text-sm font-medium">{keys.length ? `${keys.length} topics · ${board.toUpperCase()}` : board.toUpperCase()}</span>
                  </span>
                  <span className="rounded-full bg-white p-1 text-black [--hair:#e9e9e9] [--subject:#000]">
                    <ProgressRing value={progressPct(keys, rag)} size={56} stroke={6} label={`${name(id)} confidence`} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** First visit: what GCSE.Learn is, and one button to start. */
function Welcome({ stats }: { stats: DashboardStats }) {
  const features: { title: string; body: string; sticker: StickerKind; color: "sun" | "blue" | "lavender" | "mint"; bg: string }[] = [
    { title: `${stats.questions.toLocaleString("en-GB")} exam-style questions`, body: "Self-mark with exam-style mark schemes, filtered by topic and tier.", sticker: "pencil", color: "sun", bg: "bg-band-sky" },
    { title: `${stats.flashcards} flashcards`, body: "Spaced repetition brings each card back just before you'd forget it.", sticker: "book", color: "lavender", bg: "bg-volt text-volt-ink" },
    { title: `${stats.subjects} subjects, 4 exam boards`, body: "Pick yours once and everything matches your specification.", sticker: "atom", color: "mint", bg: "bg-band-lavender" },
    { title: "A planner that thinks", body: "Countdowns to every paper and a week built around your weakest topics.", sticker: "clock", color: "blue", bg: "bg-band-concrete" },
  ];
  return (
    <div className="flex flex-col gap-8">
      <section className="relative -mx-4 -mt-6 flex flex-col gap-8 overflow-hidden border-b border-line bg-band-sky px-4 pb-10 pt-10 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-0 lg:rounded-hero lg:border lg:p-14">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <h1 className="text-[clamp(4rem,14vw,11rem)] lowercase">
            your gcses,
            <br />
            sorted.
          </h1>
          <StickerCluster stickers={[["star", "sun"], ["rocket", "ember"], ["check", "violet"]]} className="mb-4" />
        </div>
        <p className="max-w-xl text-lg font-medium">
          Notes, flashcards, quizzes, past papers and a revision planner, matched to your subjects and exam boards. Free, and it remembers your progress.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/onboarding">
              Set up my subjects <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/practice">Try a question</Link>
          </Button>
        </div>
      </section>
      <div className="-mx-4 sm:-mx-6 lg:mx-0 lg:overflow-hidden lg:rounded-full">
        <Marquee items={["Maths", "English", "Biology", "Chemistry", "Physics", "History", "Geography", "Languages", "and 17 more"]} />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {features.map((f, i) => (
          <li key={f.title} className={cn("relative flex min-h-48 flex-col justify-end gap-2 overflow-hidden rounded-card border border-line p-6", f.bg)}>
            <Sticker kind={f.sticker} color={f.color} size={72} rotate={i % 2 ? 10 : -10} className="absolute right-5 top-5" />
            <h2 className="max-w-[80%] text-2xl text-inherit">{f.title}</h2>
            <p className="max-w-md opacity-80">{f.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
