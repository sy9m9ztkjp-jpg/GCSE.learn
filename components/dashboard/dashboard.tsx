"use client";

import Link from "next/link";
import { ArrowRight, Layers, CalendarDays, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Skeleton } from "@/components/ui/states";
import { SubjectIcon } from "@/lib/icons";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { BOARDS, type SubjectSummary } from "@/lib/types";
import { subjectStyle } from "@/lib/utils";

export function Dashboard({ subjects }: { subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const [profile] = useProfile();

  if (!hydrated) {
    return (
      <div className="flex flex-col gap-6" aria-busy="true">
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-40" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      </div>
    );
  }

  if (!profile.onboarded) {
    return (
      <section className="flex flex-col items-start gap-6 rounded-hero border-2 border-line bg-primary p-6 text-primary-ink shadow-press sm:p-10">
        <h1 className="text-3xl font-extrabold text-primary-ink sm:text-4xl">Your GCSEs, sorted.</h1>
        <p className="max-w-xl text-base">
          Notes, flashcards, quizzes and past papers for your subjects and exam boards, plus a planner that tells you
          what to revise next.
        </p>
        <Button asChild variant="volt" size="lg">
          <Link href="/onboarding">
            Set up my subjects <ArrowRight />
          </Link>
        </Button>
      </section>
    );
  }

  const mine = profile.subjects
    .map((c) => ({ ...c, subject: subjects.find((s) => s.id === c.id) }))
    .filter((c): c is typeof c & { subject: SubjectSummary } => Boolean(c.subject));

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{profile.name ? `Hi ${profile.name}.` : "Welcome back."}</h1>
        <p className="text-ink-soft">Pick a subject to start, or review your flashcards.</p>
      </header>

      <section aria-labelledby="quick" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <h2 id="quick" className="sr-only">Quick links</h2>
        {[
          { href: "/review", label: "Review flashcards", icon: Layers },
          { href: "/planner", label: "Plan my week", icon: CalendarDays },
          { href: "/practice", label: "Practice questions", icon: FileText },
        ].map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="rounded-card">
            <Card interactive className="flex items-center gap-3 py-4">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <span className="font-display text-base font-bold">{label}</span>
            </Card>
          </Link>
        ))}
      </section>

      <section aria-labelledby="mine" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="mine" className="text-xl font-bold">Your subjects</h2>
          <Link href="/settings" className="text-sm font-semibold text-ink-soft underline-offset-4 hover:underline">
            Edit subjects
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map(({ subject: s, board }) => (
            <li key={s.id} style={subjectStyle(s.id)}>
              <Link href={`/subjects/${s.id}`} className="block rounded-card">
                <Card interactive className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-line bg-subject text-on-subject">
                    <SubjectIcon name={s.icon} className="size-6" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="truncate font-display text-base font-bold">{s.name}</span>
                    <Badge className="self-start">{BOARDS[board].short}</Badge>
                  </span>
                  {/* Real progress arrives with the progress tracker (phase 7). */}
                  <ProgressRing value={0} size={52} stroke={6} label={`${s.name} progress`} />
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
