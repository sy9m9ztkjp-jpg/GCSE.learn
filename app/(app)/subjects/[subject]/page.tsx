import Link from "next/link";
import { notFound } from "next/navigation";
import { BOARDS, type BoardId } from "@/lib/types";
import { SubjectHub } from "@/components/subjects/subject-hub";
import { getSubject, getSubjects, getSubjectSummaries } from "@/lib/content";
import { getBoardPaperLinks, getPaperCatalogue } from "@/lib/practice";
import { notedTopicKeys, questionsForSubject } from "@/lib/bank";
import { getDecks } from "@/lib/study";

/** Build every subject page ahead of time. */
export function generateStaticParams() {
  return getSubjects().map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const s = getSubject(subject);
  const lvl = s?.level === "alevel" ? "A-level" : "GCSE";
  return {
    title: s ? `${lvl} ${s.name} revision` : "Subject",
    description: s ? `${lvl} ${s.name} notes, exam-style questions, flashcards and past papers for ${Object.values(s.boards).map((b) => b?.label).filter(Boolean).join(", ") || "every exam board"}.` : undefined,
  };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();
  const noteKeys = notedTopicKeys().filter((k) => k.startsWith(`${id}/`));
  return (
    <>
    <SubjectHub
      subject={subject}
      noteKeys={noteKeys}
      papers={getPaperCatalogue().filter((p) => p.subject === id)}
      summaries={getSubjectSummaries()}
      boardLinks={getBoardPaperLinks()}
      questionCount={questionsForSubject(id).length}
      decks={getDecks().filter((d) => d.subject === id)}
    />
      {/* Every topic on every board, in the HTML for search engines and quick navigation. */}
      <details className="mt-12 rounded-card border border-line bg-surface p-5">
        <summary className="cursor-pointer text-lg font-bold">Course outline for every exam board</summary>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {(Object.entries(subject.boards) as [BoardId, NonNullable<(typeof subject.boards)[BoardId]>][]).map(([board, spec]) => (
            <section key={board} className="flex flex-col gap-2">
              <h2 className="text-lg">
                {spec.label ?? BOARDS[board].name}
                {spec.specCode ? ` (${spec.specCode})` : ""}
              </h2>
              {spec.papers.map((p) => (
                <div key={p.id}>
                  <h3 className="text-sm font-bold text-ink-soft">{p.name}</h3>
                  <ul className="list-disc pl-5">
                    {p.topics.map((t) => (
                      <li key={t.id}>
                        <Link href={`/subjects/${id}/${board}/${t.id}`} className="underline-offset-4 hover:underline">
                          {t.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </details>
    </>
  );
}
