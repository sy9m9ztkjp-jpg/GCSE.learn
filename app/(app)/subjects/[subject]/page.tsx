import { notFound } from "next/navigation";
import { SubjectHub } from "@/components/subjects/subject-hub";
import { getSubject, getSubjects } from "@/lib/content";
import { listNoteKeys } from "@/lib/notes";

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
  return <SubjectHub subject={subject} noteKeys={noteKeys} />;
}
