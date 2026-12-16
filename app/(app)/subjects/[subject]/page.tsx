import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { EmptyState } from "@/components/ui/states";
import { getSubject, getSubjects } from "@/lib/content";
import { subjectStyle } from "@/lib/utils";

/** Build every subject page ahead of time. */
export function generateStaticParams() {
  return getSubjects().map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  return { title: getSubject(subject)?.name ?? "Subject" };
}

/*
 * Subject hub. Phase 3 adds the tabs (Topics · Papers · Flashcards · Quizzes ·
 * Progress) and the topic tree for the student's exam board.
 */
export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();

  return (
    <div style={subjectStyle(subject.id)}>
      <PageHeader
        title={subject.name}
        crumbs={[{ label: "Home", href: "/" }, { label: "Subjects", href: "/subjects" }, { label: subject.name }]}
      />
      <EmptyState
        icon={<BookOpen />}
        title="Topics are on their way"
        body={`The ${subject.name} topic list, notes and quizzes for your exam board are being added next.`}
      />
    </div>
  );
}
