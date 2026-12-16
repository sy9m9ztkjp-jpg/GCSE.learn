"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { ChevronRight, ExternalLink, FileText, Layers, ListChecks, TrendingUp, BookOpenCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { PaperList } from "@/components/practice/paper-list";
import type { PaperEntry } from "@/lib/practice-types";
import { SubjectIcon } from "@/lib/icons";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { BOARDS, type BoardId, type Subject, type SubjectSummary } from "@/lib/types";
import { cn, subjectStyle } from "@/lib/utils";

/*
 * Subject hub. Tabs follow 21st.dev "Tabs" (@haassiib, tabs-roving-focus):
 * an underline tab list with arrow-key navigation (Radix provides the roving
 * focus). The active tab is kept in the URL hash so it can be shared
 * (UI/UX Pro Max: deep linking).
 */
const TABS = [
  { id: "topics", label: "Topics", icon: BookOpenCheck },
  { id: "papers", label: "Papers", icon: FileText },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quizzes", label: "Quizzes", icon: ListChecks },
  { id: "progress", label: "Progress", icon: TrendingUp },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function SubjectHub({
  subject,
  noteKeys,
  papers,
  summaries,
  boardLinks,
  questionCount,
}: {
  subject: Subject;
  noteKeys: string[];
  papers: PaperEntry[];
  summaries: SubjectSummary[];
  boardLinks: Record<string, string>;
  questionCount: number;
}) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const boards = Object.keys(subject.boards) as BoardId[];
  const myBoard = profile.subjects.find((s) => s.id === subject.id)?.board;
  // Default: the student's own board, else the first board with a topic list.
  const fallback = boards.find((b) => subject.boards[b]!.papers.length > 0) ?? boards[0];
  const [picked, setPicked] = useState<BoardId | null>(null);
  const board = picked ?? (hydrated && myBoard && boards.includes(myBoard) ? myBoard : fallback);
  const spec = subject.boards[board]!;

  const [tab, setTab] = useState<TabId>("topics");
  useEffect(() => {
    const h = window.location.hash.slice(1) as TabId;
    if (TABS.some((t) => t.id === h)) setTab(h);
  }, []);
  const changeTab = (v: string) => {
    setTab(v as TabId);
    history.replaceState(null, "", `#${v}`);
  };

  return (
    <div style={subjectStyle(subject.id)} className="flex flex-col gap-8">
      <header className="-mx-4 -mt-6 flex flex-col gap-5 border-b-2 border-line bg-subject px-4 pb-6 pt-6 text-on-subject sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-0 lg:rounded-hero lg:border-2 lg:p-8 lg:shadow-press">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Subjects", href: "/subjects" }, { label: subject.name }]} />
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-line bg-surface text-ink">
            <SubjectIcon name={subject.icon} className="size-7" />
          </span>
          <h1 className="text-2xl font-extrabold text-on-subject sm:text-4xl">{subject.name}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="radiogroup" aria-label="Exam board" className="flex flex-wrap gap-2">
            {boards.map((b) => (
              <button
                key={b}
                role="radio"
                aria-checked={b === board}
                onClick={() => setPicked(b)}
                className={cn(
                  "h-11 cursor-pointer rounded-full border-2 border-line px-4 text-sm font-semibold",
                  b === board ? "bg-ink text-paper" : "bg-surface/70 text-ink hover:bg-surface",
                )}
              >
                {BOARDS[b].short}
                {b === myBoard && hydrated && <span className="sr-only"> (your board)</span>}
              </button>
            ))}
          </div>
          {spec.specCode && (
            <span className="text-sm font-semibold">
              Specification {spec.specCode}
              {spec.specUrl && (
                <a
                  href={spec.specUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex items-center gap-1 underline underline-offset-4"
                >
                  official page <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </span>
          )}
        </div>
      </header>

      <Tabs.Root value={tab} onValueChange={changeTab} className="flex flex-col gap-6">
        <Tabs.List
          aria-label={`${subject.name} sections`}
          className="-mx-4 flex gap-1 overflow-x-auto border-b-2 border-hair px-4 sm:mx-0 sm:px-0"
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <Tabs.Trigger
              key={id}
              value={id}
              className="-mb-0.5 inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 border-b-[3px] border-transparent px-3 font-display font-semibold text-ink-soft hover:text-ink data-[state=active]:border-ink data-[state=active]:text-ink"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="topics" className="flex flex-col gap-8 focus-visible:outline-none">
          {spec.examNote && <p className="max-w-3xl text-ink-soft">{spec.examNote}</p>}
          {spec.papers.length === 0 ? (
            <EmptyState
              icon={<BookOpenCheck />}
              title={`${BOARDS[board].name} topic list coming soon`}
              body="We're adding this board's specification topic by topic. Until then, the official specification lists everything you need to know."
              action={
                spec.specUrl ? (
                  <a href={spec.specUrl} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
                    Open the official specification
                  </a>
                ) : undefined
              }
            />
          ) : (
            spec.papers.map((paper) => (
              <section key={paper.id} aria-labelledby={`p-${paper.id}`} className="flex flex-col gap-3">
                <h2 id={`p-${paper.id}`} className="text-lg font-bold">
                  {paper.name}
                </h2>
                <ol className="overflow-hidden rounded-card border-2 border-line bg-surface shadow-press-sm">
                  {paper.topics.map((t) => {
                    const hasNotes = noteKeys.includes(`${subject.id}/${board}/${t.id}`);
                    return (
                      <li key={t.id} className="border-t-2 border-hair first:border-t-0">
                        <Link
                          href={`/subjects/${subject.id}/${board}/${t.id}`}
                          className="flex min-h-16 items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-2 focus-visible:-outline-offset-4 sm:px-5"
                        >
                          {t.specRef && (
                            <span className="w-10 shrink-0 text-sm font-semibold text-ink-soft">{t.specRef}</span>
                          )}
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className="font-display font-bold">{t.title}</span>
                            {t.subtopics && <span className="text-sm text-ink-soft">{t.subtopics.length} parts</span>}
                          </span>
                          {hasNotes && <Badge tone="subject">Notes</Badge>}
                          <ChevronRight className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))
          )}
        </Tabs.Content>

        <Tabs.Content value="papers" className="flex flex-col gap-6 focus-visible:outline-none">
          {questionCount > 0 && (
            <Link
              href={`/practice?subject=${subject.id}`}
              className="flex items-center justify-between gap-4 rounded-card border-2 border-line bg-surface-2 px-5 py-4 font-display font-bold hover:bg-surface"
            >
              <span>
                Practise {questionCount} exam-style {subject.name} questions
                <span className="block font-sans text-sm font-normal text-ink-soft">Self-mark with the mark scheme and track your scores.</span>
              </span>
              <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          )}
          <PaperList papers={papers} subjects={summaries} boardLinks={boardLinks} lockSubject={subject.id} />
        </Tabs.Content>

        {(
          [
            ["flashcards", Layers, "Flashcard decks", "A deck for every topic, scheduled so you review cards just before you'd forget them."],
            ["quizzes", ListChecks, "Topic quizzes", "Quick multiple-choice quizzes with an explanation for every answer."],
            ["progress", TrendingUp, "Your progress", "Rate each topic red, amber or green and see your weakest topics first."],
          ] as const
        ).map(([id, Icon, title, body]) => (
          <Tabs.Content key={id} value={id} className="focus-visible:outline-none">
            <EmptyState icon={<Icon />} title={title} body={`${body} Coming in the next update.`} />
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </div>
  );
}
