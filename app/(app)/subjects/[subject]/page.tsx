import { notFound } from "next/navigation";
import { SubjectHub } from "@/components/subjects/subject-hub";
import { getSubject, getSubjects, getSubjectSummaries } from "@/lib/content";
import { getBoardPaperLinks, getPaperCatalogue, getQuestionBank } from "@/lib/practice";
import { listNoteKeys } from "@/lib/notes";
import { getDecks } from "@/lib/study";
import { generateMathsBank } from "@/lib/generators/maths";
import { generateScienceBank } from "@/lib/generators/science";

/** Build every subject page ahead of time. */
export function generateStaticParams() {
  return getSubjects().map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  return { title: getSubject(subject)?.name ?? "Subject" };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();
  const noteKeys = listNoteKeys().filter((k) => k.startsWith(`${id}/`));
  return (
    <SubjectHub
      subject={subject}
      noteKeys={noteKeys}
      papers={getPaperCatalogue().filter((p) => p.subject === id)}
      summaries={getSubjectSummaries()}
      boardLinks={getBoardPaperLinks()}
      questionCount={[...getQuestionBank(), ...generateMathsBank({}), ...generateScienceBank({})].filter((q) => q.subject === id).length}
      decks={getDecks().filter((d) => d.subject === id)}
    />
  );
}
