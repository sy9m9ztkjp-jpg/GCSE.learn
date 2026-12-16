import { PageHeader } from "@/components/shell/page-header";
import { SubjectGrid } from "@/components/subjects/subject-grid";
import { getSubjectSummaries } from "@/lib/content";

export const metadata = { title: "Subjects" };

export default function SubjectsPage() {
  return (
    <>
      <PageHeader
        title="Subjects"
        crumbs={[{ label: "Home", href: "/" }, { label: "Subjects" }]}
        description="Notes, flashcards, quizzes and past papers for every GCSE subject."
      />
      <SubjectGrid subjects={getSubjectSummaries()} />
    </>
  );
}
