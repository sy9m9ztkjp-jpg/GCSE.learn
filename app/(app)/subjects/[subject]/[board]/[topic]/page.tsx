import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, ExternalLink, Layers, ListChecks, FileText, PenLine } from "lucide-react";
import { Breadcrumbs } from "@/components/shell/page-header";
import { TableOfContents } from "@/components/notes/toc";
import { mdxComponents } from "@/components/notes/mdx-components";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getSubject, getSubjects } from "@/lib/content";
import { getNote } from "@/lib/notes";
import { getTopicQuestions } from "@/lib/practice";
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
  return { title: found ? `${found.topic.title} · ${found.subject.name}` : "Topic" };
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const found = find(p);
  if (!found) notFound();
  const { subject, spec, board, paper, topic, prev, next } = found;
  const note = getNote(subject.id, board, topic.id);
  const base = `/subjects/${subject.id}/${board}`;
  const questions = getTopicQuestions(subject.id, board, topic.id);

  return (
    <div style={subjectStyle(subject.id)} className="flex flex-col gap-8">
      <header className="-mx-4 -mt-6 flex flex-col gap-4 border-b-2 border-line bg-subject px-4 py-6 text-on-subject sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-0 lg:rounded-hero lg:border-2 lg:p-8 lg:shadow-press">
        <Breadcrumbs
          crumbs={[
            { label: "Subjects", href: "/subjects" },
            { label: subject.name, href: `/subjects/${subject.id}` },
            { label: topic.title },
          ]}
        />
        <h1 className="text-2xl font-extrabold text-on-subject sm:text-4xl">{topic.title}</h1>
        {note?.summary && <p className="max-w-2xl text-base">{note.summary}</p>}
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-surface">{BOARDS[board].short}</Badge>
          <Badge className="bg-surface">{paper.name}</Badge>
          {topic.specRef && <Badge className="bg-surface">Spec {topic.specRef}</Badge>}
        </div>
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
      ) : (
        <section aria-labelledby="todo" className="flex max-w-[68ch] flex-col gap-5">
          <div className="flex items-start gap-3 rounded-card border-2 border-dashed border-line bg-surface-2 p-5">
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
                <li key={s.id} className="rounded-card border-2 border-line bg-surface px-4 py-3 font-semibold">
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

      <section aria-labelledby="practise" className="flex flex-col gap-4 border-t-2 border-hair pt-8">
        <h2 id="practise" className="text-xl font-bold">Practise this topic</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <EmptyState icon={<Layers />} title="Flashcards" body="A deck for this topic is coming in the next update." />
          <EmptyState icon={<ListChecks />} title="Quiz" body="Ten quick questions with explanations, coming soon." />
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
          </div>
        )}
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
