"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { Award, Route, ChevronRight, ExternalLink, FileText, Layers, ListChecks, TrendingUp, BookOpenCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/shell/page-header";
import { StickerCluster } from "@/components/ui/stickers";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { PaperList } from "@/components/practice/paper-list";
import { PmtLinks } from "@/components/subjects/pmt-links";
import { ModelAnswers } from "@/components/subjects/model-answers";
import { LearnPath } from "@/components/learn/learn-path";
import type { PaperEntry } from "@/lib/practice-types";
import type { Deck, QuizResult } from "@/lib/study-types";
import type { CardState } from "@/lib/srs";
import { useStored } from "@/lib/use-stored";
import { useRag, progressPct } from "@/lib/progress";
import { RagRater } from "@/components/progress/rag-rater";
import { ProgressRing } from "@/components/ui/progress-ring";
import { todayISO } from "@/lib/utils";
import { SubjectIcon } from "@/lib/icons";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { BOARDS, inMyCourse, type BoardId, type Subject, type SubjectSummary } from "@/lib/types";
import { cn, subjectStyle } from "@/lib/utils";

/*
 * Subject hub. Tabs follow 21st.dev "Tabs" (@haassiib, tabs-roving-focus):
 * an underline tab list with arrow-key navigation (Radix provides the roving
 * focus). The active tab is kept in the URL hash so it can be shared
 * (UI/UX Pro Max: deep linking).
 */
const TABS = [
  { id: "learn", label: "Learn", icon: Route },
  { id: "topics", label: "Topics", icon: BookOpenCheck },
  { id: "papers", label: "Papers", icon: FileText },
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quizzes", label: "Quizzes", icon: ListChecks },
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "model-answers", label: "Model answers", icon: Award },
] as const;
type TabId = (typeof TABS)[number]["id"];
/** Subjects that get the "Model answers" tab (board-published marked essays). */
const HAS_MODEL_ANSWERS = ["english-literature"];

export function SubjectHub({
  subject,
  noteKeys,
  papers,
  summaries,
  boardLinks,
  questionCount,
  decks,
}: {
  subject: Subject;
  noteKeys: string[];
  papers: PaperEntry[];
  summaries: SubjectSummary[];
  boardLinks: Record<string, string>;
  questionCount: number;
  decks: Deck[];
}) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const boards = Object.keys(subject.boards) as BoardId[];
  const myBoard = profile.subjects.find((s) => s.id === subject.id)?.board;
  // Default: the student's own board, else the first board with a topic list.
  const fallback = boards.find((b) => subject.boards[b]!.papers.length > 0) ?? boards[0];
  const [picked, setPicked] = useState<BoardId | null>(null);
  const board = picked ?? (hydrated && myBoard && boards.includes(myBoard) ? myBoard : fallback);
  const fullSpec = subject.boards[board]!;
  // Set-text subjects: only the texts this student studies, unless they ask to see all.
  const [showAllTexts, setShowAllTexts] = useState(false);
  const filtering = hydrated && !showAllTexts && (profile.texts?.[subject.id]?.length ?? 0) > 0;
  const spec = filtering
    ? {
        ...fullSpec,
        papers: fullSpec.papers
          .map((p) => ({ ...p, topics: p.topics.filter((t) => inMyCourse(profile, subject.id, t.id, t.group)) }))
          .filter((p) => p.topics.length),
      }
    : fullSpec;
  const hasTextChoice = hydrated && (profile.texts?.[subject.id]?.length ?? 0) > 0;

  const [cardStates] = useStored<Record<string, CardState>>("cards", {});
  const [quizResults] = useStored<Record<string, QuizResult>>("quiz", {});
  const boardDecks = decks.filter((d) => d.board === board || d.board === "all");
  const [rag] = useRag();
  const topicKeys = spec.papers.flatMap((p) => p.topics.map((t) => `${subject.id}/${board}/${t.id}`));
  const pct = hydrated ? progressPct(topicKeys, rag) : 0;
  const counts = { red: 0, amber: 0, green: 0, none: 0 };
  if (hydrated) topicKeys.forEach((k) => (rag[k] ? counts[rag[k]]++ : counts.none++));
  const today = todayISO();

  const [tab, setTab] = useState<TabId>("learn");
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
      <header className="relative flex flex-col gap-6 rounded-band border border-line bg-subject px-5 pb-8 pt-6 text-on-subject sm:px-8 lg:rounded-hero lg:p-10">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Subjects", href: "/subjects" }, { label: subject.name }]} />
        <div className="flex items-end gap-4">
          <h1 className="text-[clamp(2.25rem,8vw,6.5rem)] lowercase text-on-subject">{subject.name}</h1>
          <StickerCluster
            className="hidden md:flex"
            stickers={[
              ["book", "white"],
              ["star", "sun"],
              ["pencil", "violet"],
            ]}
          />
        </div>
        <span className="sr-only">
          <SubjectIcon name={subject.icon} />
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="radiogroup" aria-label="Exam board" className="flex flex-wrap gap-2">
            {boards.map((b) => (
              <button
                key={b}
                role="radio"
                aria-checked={b === board}
                onClick={() => setPicked(b)}
                className={cn(
                  "h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold",
                  b === board ? "bg-ink text-paper" : "bg-surface/70 text-ink hover:bg-surface",
                )}
              >
                {subject.boards[b]?.label ?? BOARDS[b].short}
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
          className="-mx-4 flex gap-1 overflow-x-auto border-b border-hair px-4 sm:mx-0 sm:px-0"
        >
          {TABS.filter((t) => t.id !== "model-answers" || HAS_MODEL_ANSWERS.includes(subject.id)).map(({ id, label, icon: Icon }) => (
            <Tabs.Trigger
              key={id}
              value={id}
              className="-mb-0.5 inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 border-b-[3px] border-transparent px-3 font-sans font-semibold text-ink-soft hover:text-ink data-[state=active]:border-ink data-[state=active]:text-ink"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="learn" className="focus-visible:outline-none">
          {spec.papers.some((p) => p.topics.length) ? (
            <LearnPath subject={subject.id} board={board} papers={spec.papers} />
          ) : (
            <EmptyState icon={<Route />} title="Lessons are on their way" body="This board's topic list is still being added." />
          )}
        </Tabs.Content>
        <Tabs.Content value="topics" className="flex flex-col gap-8 focus-visible:outline-none">
          {spec.examNote && <p className="max-w-3xl text-ink-soft">{spec.examNote}</p>}
          {hasTextChoice && (
            <div className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-band-lavender px-5 py-4">
              <p className="flex-1 font-bold">{showAllTexts ? "Showing every set text on this board." : "Showing only the texts you study."}</p>
              <button
                type="button"
                onClick={() => setShowAllTexts((v) => !v)}
                className="h-11 cursor-pointer rounded-full border border-line bg-surface px-4 text-sm font-bold hover:bg-surface-2"
              >
                {showAllTexts ? "Show only mine" : "Show all texts"}
              </button>
              <Link href="/settings#texts-h" className="text-sm font-bold underline underline-offset-4">
                Change my texts
              </Link>
            </div>
          )}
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
                <ol className="overflow-hidden rounded-card border border-line bg-surface shadow-press-sm">
                  {paper.topics.map((t) => {
                    const hasNotes = noteKeys.includes(`${subject.id}/${board}/${t.id}`);
                    return (
                      <li key={t.id} className="border-t border-hair first:border-t-0">
                        <Link
                          href={`/subjects/${subject.id}/${board}/${t.id}`}
                          className="flex min-h-16 items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-2 focus-visible:-outline-offset-4 sm:px-5"
                        >
                          {t.specRef && (
                            <span className="w-10 shrink-0 text-sm font-semibold text-ink-soft">{t.specRef}</span>
                          )}
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className="font-sans font-bold">{t.title}</span>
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
              className="flex items-center justify-between gap-4 rounded-card border border-line bg-surface-2 px-5 py-4 font-sans font-bold hover:bg-surface"
            >
              <span>
                Practise {questionCount} exam-style {subject.name} questions
                <span className="block font-sans text-sm font-normal text-ink-soft">Self-mark with the mark scheme and track your scores.</span>
              </span>
              <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          )}
          <PmtLinks subject={subject.id} board={board} />
          <PaperList papers={papers} subjects={summaries} boardLinks={boardLinks} lockSubject={subject.id} />
        </Tabs.Content>

        <Tabs.Content value="flashcards" className="focus-visible:outline-none">
          {boardDecks.length === 0 ? (
            <EmptyState icon={<Layers />} title="Flashcards coming soon" body={`Decks for ${subject.name} are being written.`} />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {boardDecks.map((d) => {
                const dueN = hydrated ? d.cards.filter((c) => cardStates[c.id] && cardStates[c.id].due <= today).length : 0;
                const seenN = hydrated ? d.cards.filter((c) => cardStates[c.id]).length : 0;
                return (
                  <li key={d.key}>
                    <Link
                      href={`/review?deck=${encodeURIComponent(d.key)}`}
                      className="flex h-full items-center justify-between gap-4 rounded-card border border-line bg-surface px-5 py-4 hover:bg-surface-2"
                    >
                      <span className="flex flex-col">
                        <span className="font-bold">{d.topicTitle}</span>
                        <span className="text-sm text-ink-soft">
                          {d.cards.length} cards · {seenN ? `${seenN} started` : "not started"}
                        </span>
                      </span>
                      {dueN > 0 ? <Badge tone="amber">{dueN} due</Badge> : <ChevronRight className="size-5 shrink-0" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Tabs.Content>

        <Tabs.Content value="quizzes" className="focus-visible:outline-none">
          {boardDecks.filter((d) => d.cards.length >= 4).length === 0 ? (
            <EmptyState icon={<ListChecks />} title="Quizzes coming soon" body={`Quizzes for ${subject.name} are being written.`} />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {boardDecks
                .filter((d) => d.cards.length >= 4)
                .map((d) => {
                  const r = hydrated ? quizResults[d.key] : undefined;
                  return (
                    <li key={d.key}>
                      <Link
                        href={`/quiz?deck=${encodeURIComponent(d.key)}`}
                        className="flex h-full items-center justify-between gap-4 rounded-card border border-line bg-surface px-5 py-4 hover:bg-surface-2"
                      >
                        <span className="flex flex-col">
                          <span className="font-bold">{d.topicTitle}</span>
                          <span className="text-sm text-ink-soft">
                            {Math.min(10, d.cards.length)} questions{r ? ` · best ${r.best}/${r.total}` : ""}
                          </span>
                        </span>
                        <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
            </ul>
          )}
        </Tabs.Content>

        <Tabs.Content value="progress" className="flex flex-col gap-6 focus-visible:outline-none">
          {topicKeys.length === 0 ? (
            <EmptyState icon={<TrendingUp />} title="Nothing to track yet" body="This board's topic list is coming soon." />
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-6 rounded-card border border-line bg-band-sky p-5">
                <ProgressRing value={pct} size={96} stroke={10} label={`${subject.name} progress`} />
                <div className="flex flex-col gap-1">
                  <p className="text-2xl font-bold">{pct}% confident</p>
                  <p className="text-ink-soft">
                    {counts.green} got it · {counts.amber} getting there · {counts.red} not yet · {counts.none} not rated
                  </p>
                </div>
              </div>
              {spec.papers.map((paper) => (
                <section key={paper.id} aria-labelledby={`rag-${paper.id}`} className="flex flex-col gap-3">
                  <h2 id={`rag-${paper.id}`} className="text-lg">{paper.name}</h2>
                  <ul className="overflow-hidden rounded-card border border-line bg-surface">
                    {paper.topics.map((t) => (
                      <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-hair px-4 py-3 first:border-t-0 sm:px-5">
                        <Link href={`/subjects/${subject.id}/${board}/${t.id}`} className="font-bold underline-offset-4 hover:underline">
                          {t.title}
                        </Link>
                        <RagRater compact topicKey={`${subject.id}/${board}/${t.id}`} label={`Confidence in ${t.title}`} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </>
          )}
        </Tabs.Content>
        {HAS_MODEL_ANSWERS.includes(subject.id) && (
          <Tabs.Content value="model-answers" className="focus-visible:outline-none">
            <ModelAnswers
              board={board}
              myTexts={profile.texts?.[subject.id] ?? []}
              textTitle={(id) => fullSpec.papers.flatMap((p) => p.topics).find((t) => t.id === id)?.title ?? id.replace(/-/g, " ")}
            />
          </Tabs.Content>
        )}
      </Tabs.Root>
    </div>
  );
}
