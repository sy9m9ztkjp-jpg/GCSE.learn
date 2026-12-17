import { notFound } from "next/navigation";
import { Lesson } from "@/components/learn/lesson";
import { getSubject, getSubjects } from "@/lib/content";
import { lessonPool } from "@/lib/lesson";
import type { BoardId } from "@/lib/types";

type Params = { subject: string; board: string; topic: string };

export function generateStaticParams(): Params[] {
  return getSubjects().flatMap((s) =>
    Object.entries(s.boards).flatMap(([board, spec]) => spec!.papers.flatMap((p) => p.topics.map((t) => ({ subject: s.id, board, topic: t.id })))),
  );
}
export const dynamicParams = false;

function find(p: Params) {
  const subject = getSubject(p.subject);
  const spec = subject?.boards[p.board as BoardId];
  const topic = spec?.papers.flatMap((x) => x.topics).find((t) => t.id === p.topic);
  return subject && topic ? { subject, topic, board: p.board as BoardId } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const f = find(await params);
  return { title: f ? `Lesson: ${f.topic.title}` : "Lesson" };
}

export default async function LessonPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const f = find(p);
  if (!f) notFound();
  const back = `/subjects/${p.subject}/${p.board}/${p.topic}`;
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-bold text-ink-soft">
        {f.subject.name} · {f.topic.title}
      </p>
      <Lesson pool={lessonPool(f.subject.id, f.board, f.topic)} lessonKey={`${p.subject}/${p.board}/${p.topic}`} title={f.topic.title} backHref={back} />
    </div>
  );
}
