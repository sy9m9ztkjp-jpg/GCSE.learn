import { PageHeader } from "@/components/shell/page-header";
import { PracticeTabs } from "@/components/practice/practice-tabs";
import { getSubjectSummaries } from "@/lib/content";
import { getBoardPaperLinks, getPaperCatalogue, getQuestionBank } from "@/lib/practice";

export const metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <>
      <PageHeader
        title="Practice"
        crumbs={[{ label: "Home", href: "/" }, { label: "Practice" }]}
        description="Exam-style questions by topic, and every past paper for your exam board."
      />
      <PracticeTabs
        questions={getQuestionBank()}
        papers={getPaperCatalogue()}
        subjects={getSubjectSummaries()}
        boardLinks={getBoardPaperLinks()}
      />
    </>
  );
}
