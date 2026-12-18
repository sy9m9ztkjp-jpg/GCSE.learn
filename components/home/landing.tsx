import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { Sticker, StickerCluster } from "@/components/ui/stickers";
import type { SubjectSummary } from "@/lib/types";
import { subjectStyle } from "@/lib/utils";

/**
 * The public home page for visitors who haven't set up yet. Rendered on the
 * server so search engines and first-time visitors see real content.
 */
export function Landing({
  stats,
  subjects,
}: {
  stats: { questions: number; flashcards: number; notes: number; subjects: number };
  subjects: SubjectSummary[];
}) {
  const fmt = (n: number) => n.toLocaleString("en-GB");
  const gcse = subjects.filter((s) => (s.level ?? "gcse") === "gcse");
  const alevel = subjects.filter((s) => s.level === "alevel");
  return (
    <div className="landing-only flex flex-col gap-12">
      <section className="relative flex flex-col gap-6 rounded-band border border-line bg-band-sky px-5 pb-10 pt-10 sm:px-8 lg:rounded-hero lg:p-14">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="min-w-0 flex-1 text-[clamp(3rem,10vw,8rem)] lowercase">revise smarter.</h1>
          <StickerCluster className="hidden sm:flex" stickers={[["star", "sun"], ["bolt", "violet"], ["brain", "mint"]]} />
        </div>
        <p className="max-w-2xl text-xl font-medium">
          Free GCSE and A-level revision that matches your exam board: {fmt(stats.questions)} exam-style questions, notes for every topic,{" "}
          {fmt(stats.flashcards)} flashcards, XP and a leaderboard for your school.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/onboarding">Start revising, it's free</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/subjects">Browse subjects</Link>
          </Button>
        </div>
      </section>

      <Marquee items={["AQA", "Edexcel", "OCR", "Eduqas", "GCSE", "A-level", "Notes", "Exam questions", "Flashcards", "XP", "Leaderboards"]} />

      <section aria-label="What's inside" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {(
          [
            ["Exam-style questions", stats.questions, "bg-volt"],
            ["Flashcards", stats.flashcards, "bg-band-lavender"],
            ["Topics with notes", stats.notes, "bg-band-sky"],
            ["Subjects", stats.subjects, "bg-surface"],
          ] as const
        ).map(([label, n, bg]) => (
          <div key={label} className={`rounded-card border border-line p-4 ${bg}`}>
            <p className="font-display text-3xl leading-none sm:text-5xl">{fmt(n)}</p>
            <p className="mt-2 text-sm font-bold">{label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            k: "bolt" as const,
            c: "sun" as const,
            h: "Learn in 10-question bursts",
            p: "Every topic has a learning path. Short lessons give instant feedback, XP and up to three crowns.",
          },
          {
            k: "pencil" as const,
            c: "violet" as const,
            h: "Practise like the real exam",
            p: "Questions at three difficulties for every topic, with mark schemes, plus links to every official past paper.",
          },
          {
            k: "brain" as const,
            c: "mint" as const,
            h: "Remember it for good",
            p: "Flashcards scheduled with spaced repetition, so you see each card just before you'd forget it.",
          },
        ].map((f) => (
          <article key={f.h} className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6">
            <Sticker kind={f.k} color={f.c} size={56} />
            <h2 className="text-xl">{f.h}</h2>
            <p className="text-ink-soft">{f.p}</p>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-4 rounded-band border border-line bg-band-lavender p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl">Put your school on top</h2>
        <p className="max-w-2xl text-lg">
          Every lesson, question and flashcard earns XP for you and your school. Climb the school leaderboard with your classmates, using a
          username, never your real name.
        </p>
      </section>

      {[
        ["GCSE subjects", gcse],
        ["A-level subjects", alevel],
      ].map(([title, list]) =>
        (list as SubjectSummary[]).length ? (
          <section key={title as string} className="flex flex-col gap-4">
            <h2 className="text-2xl">{title as string}</h2>
            <ul className="flex flex-wrap gap-2">
              {(list as SubjectSummary[]).map((s) => (
                <li key={s.id} style={subjectStyle(s.id)}>
                  <Link href={`/subjects/${s.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-subject px-4 font-bold text-on-subject">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}

      <section className="flex flex-col items-start gap-4 rounded-band border border-line bg-ink p-6 text-paper sm:p-10">
        <h2 className="text-2xl text-paper sm:text-3xl">Two minutes to set up. Free forever.</h2>
        <p className="max-w-xl opacity-80">Pick your year, subjects and exam boards, and everything matches your exams.</p>
        <Button asChild size="lg" variant="volt">
          <Link href="/onboarding">Get started</Link>
        </Button>
      </section>
    </div>
  );
}
