import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, ExternalLink, Layers, ListChecks, FileText, PenLine } from "lucide-react";
import { Breadcrumbs } from "@/components/shell/page-header";
import { TableOfContents } from "@/components/notes/toc";
import { mdxComponents } from "@/components/notes/mdx-components";
import { Badge } from "@/components/ui/badge";
import { StickerCluster } from "@/components/ui/stickers";
import { RagRater } from "@/components/progress/rag-rater";
import { TopicVisit } from "@/components/progress/topic-visit";
import { EmptyState } from "@/components/ui/states";
import { getSubject, getSubjects } from "@/lib/content";
import { getNote } from "@/lib/notes";
import { getTopicDecks } from "@/lib/study";
import { getKnowledge, questionsForTopic, topicKeys } from "@/lib/bank";
import { KnowledgeNotes } from "@/components/notes/knowledge-notes";
import { LessonButton } from "@/components/learn/lesson-button";
import { Button } from "@/components/ui/button";
import { PmtLinks } from "@/components/subjects/pmt-links";
import { QuestionCard } from "@/components/practice/question-card";
import { BOARDS, type BoardId } from "@/lib/types";
import { subjectStyle } from "@/lib/utils";

type Params = { subject: string; board: string; topic: string };

/** Every topic of every board is built ahead of time. */
export function generateStaticParams(): Params[] {
  return getSubjects().flatMap((s) =>
    Object.entries(s.boards).flatMap(([board, spec]) =>
      spec!.papers.flatMap((p) => p.topics.map((t) => ({ subject: s.id, board, topic: t.id }))),
    ),
  );
}
export const dynamicParams = false;

function find({ subject: sid, board, topic: tid }: Params) {
  const subject = getSubject(sid);
  const spec = subject?.boards[board as BoardId];
  if (!subject || !spec) return null;
  const all = spec.papers.flatMap((p) => p.topics.map((t) => ({ paper: p, topic: t })));
  const i = all.findIndex((x) => x.topic.id === tid);
  if (i < 0) return null;
  return { subject, spec, board: board as BoardId, ...all[i], prev: all[i - 1]?.topic, next: all[i + 1]?.topic };
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const found = find(await params);
  if (!found) return { title: "Topic" };
  const lvl = found.subject.level === "alevel" ? "A-level" : "GCSE";
  const k = topicKeys(found.subject.id, found.topic).map(getKnowledge).find(Boolean);
  return {
    title: `${found.topic.title}: ${lvl} ${found.subject.name} revision`,
    description: k?.summary.slice(0, 155) ?? `${lvl} ${found.subject.name} notes, questions and flashcards for ${found.topic.title}.`,
  };
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const found = find(p);
  if (!found) notFound();
  const { subject, spec, board, paper, topic, prev, next } = found;
  const note = getNote(subject.id, board, topic.id);
  const base = `/subjects/${subject.id}/${board}`;
  const allQuestions = questionsForTopic(subject.id, board, topic);
  // Show one of each difficulty first, then the rest in the question bank.
  const questions = [1, 2, 3]
    .map((d) => allQuestions.find((q) => q.difficulty === d))
    .filter((q): q is NonNullable<typeof q> => !!q);
  const decks = getTopicDecks(subject.id, board, topic.id);
  const deck = decks[0];
  const knowledge = topicKeys(subject.id, topic)
    .map((k) => ({ k, data: getKnowledge(k) }))
    .filter((x): x is { k: string; data: NonNullable<ReturnType<typeof getKnowledge>> } => !!x.data);
  const bankTopic = allQuestions[0]?.topic ?? topic.id;
  const bankSubject = allQuestions[0]?.subject ?? subject.id;

  return (
    <div style={subjectStyle(subject.id)} className="flex flex-col gap-8">
      <header className="flex flex-col gap-5 rounded-band border border-line bg-subject px-5 py-8 text-on-subject sm:px-8 lg:rounded-hero lg:p-10">
        <Breadcrumbs
          crumbs={[
            { label: "Subjects", href: "/subjects" },
            { label: subject.name, href: `/subjects/${subject.id}` },
            { label: topic.title },
          ]}
        />
        <div className="flex items-end gap-4">
          <h1 className="text-[clamp(2.25rem,7vw,5.5rem)] lowercase text-on-subject">{topic.title}</h1>
          <StickerCluster className="hidden md:flex" stickers={[["bulb", "sun"], ["check", "white"], ["bolt", "violet"]]} />
        </div>
        {note?.summary && <p className="max-w-2xl text-base">{note.summary}</p>}
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-surface">{spec.label ?? BOARDS[board].short}</Badge>
          <Badge className="bg-surface">{paper.name}</Badge>
          {topic.specRef && <Badge className="bg-surface">Spec {topic.specRef}</Badge>}
        </div>
        <LessonButton lessonKey={`${subject.id}/${board}/${topic.id}`} href={`/learn/${subject.id}/${board}/${topic.id}`} />
        <RagRater topicKey={`${subject.id}/${board}/${topic.id}`} label="How confident are you with this topic?" />
        <TopicVisit topicKey={`${subject.id}/${board}/${topic.id}`} title={topic.title} subject={subject.id} href={`${base}/${topic.id}`} />
      </header>

      {note ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
          <div className="lg:order-2">
            <TableOfContents headings={note.headings} />
          </div>
          <article className="max-w-[68ch] text-base leading-relaxed lg:order-1">
            <MDXRemote source={note.body} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </article>
        </div>
      ) : knowledge.length > 0 ? (
        <div className="flex flex-col gap-12">
          {knowledge.map(({ k, data }) => (
            <KnowledgeNotes key={k} k={data} heading={knowledge.length > 1 ? data.title : undefined} />
          ))}
        </div>
      ) : (
        <section aria-labelledby="todo" className="flex max-w-[68ch] flex-col gap-5">
          <div className="flex items-start gap-3 rounded-card border border-dashed border-line bg-surface-2 p-5">
            <PenLine className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 id="todo" className="text-lg font-bold">Notes for this topic are being written</h2>
              <p className="mt-1 text-ink-soft">
                This is a placeholder. Until the full notes are ready, here's what the specification expects you to know.
              </p>
            </div>
          </div>
          {topic.subtopics && (
            <ul className="flex flex-col gap-2">
              {topic.subtopics.map((s) => (
                <li key={s.id} className="rounded-card border border-line bg-surface px-4 py-3 font-semibold">
                  {s.title}
                </li>
              ))}
            </ul>
          )}
          {spec.specUrl && (
            <a href={spec.specUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4">
              Read this topic in the official specification <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          )}
        </section>
      )}

      <section aria-labelledby="practise" className="flex flex-col gap-4 border-t border-hair pt-8">
        <h2 id="practise" className="text-xl font-bold">Practise this topic</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {deck ? (
            <div className="flex flex-col items-start gap-3 rounded-card border border-line bg-band-lavender p-5">
              <Layers className="size-8" aria-hidden="true" />
              <h3 className="text-lg">Flashcards</h3>
              <p className="text-ink-soft">
                {decks.reduce((n, d) => n + d.cards.length, 0)} cards{decks.length > 1 ? ` in ${decks.length} decks` : ""}, scheduled with spaced repetition.
              </p>
              <Button asChild size="sm">
                <Link href={`/review?deck=${encodeURIComponent(deck.key)}`}>Study the deck</Link>
              </Button>
            </div>
          ) : (
            <EmptyState icon={<Layers />} title="Flashcards" body="A deck for this topic is being written." />
          )}
          {deck && deck.cards.length >= 4 ? (
            <div className="flex flex-col items-start gap-3 rounded-card border border-line bg-volt p-5 text-volt-ink">
              <ListChecks className="size-8" aria-hidden="true" />
              <h3 className="text-lg text-volt-ink">Quick quiz</h3>
              <p>{Math.min(10, deck.cards.length)} multiple-choice questions with instant feedback.</p>
              <Button asChild size="sm">
                <Link href={`/quiz?deck=${encodeURIComponent(deck.key)}`}>Start the quiz</Link>
              </Button>
            </div>
          ) : (
            <EmptyState icon={<ListChecks />} title="Quiz" body="A quiz for this topic is being written." />
          )}
          <EmptyState icon={<FileText />} title="Past papers" body="Full papers for your board are in Practice." />
        </div>
        {questions.length > 0 && (
          <div className="flex flex-col gap-4 pt-4">
            <h3 className="text-lg font-bold">Exam-style questions</h3>
            <ol className="flex flex-col gap-5">
              {questions.map((q, i) => (
                <li key={q.id}>
                  <QuestionCard q={q} number={i + 1} />
                </li>
              ))}
            </ol>
            {allQuestions.length > questions.length && (
              <Button asChild variant="secondary" className="self-start">
                <Link href={`/practice?subject=${bankSubject}&topic=${bankTopic}`}>
                  Practise all {allQuestions.length} questions on this topic
                </Link>
              </Button>
            )}
          </div>
        )}
        <PmtLinks subject={subject.id} board={board} area={subject.id === "maths" ? paper.id : undefined} />
      </section>

      <nav aria-label="Topic navigation" className="flex flex-wrap justify-between gap-4">
        {prev ? (
          <Link href={`${base}/${prev.id}`} className="inline-flex max-w-[45%] items-center gap-2 font-semibold underline-offset-4 hover:underline">
            <ArrowLeft className="size-5 shrink-0" aria-hidden="true" /> <span className="truncate">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`${base}/${next.id}`} className="ml-auto inline-flex max-w-[45%] items-center gap-2 text-right font-semibold underline-offset-4 hover:underline">
            <span className="truncate">{next.title}</span> <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
