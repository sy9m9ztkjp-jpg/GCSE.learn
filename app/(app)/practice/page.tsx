import { PageHeader } from "@/components/shell/page-header";
import { PracticeTabs } from "@/components/practice/practice-tabs";
import { getSubjectSummaries } from "@/lib/content";
import { getBoardPaperLinks, getPaperCatalogue } from "@/lib/practice";
import { questionCounts } from "@/lib/bank";

export const metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <>
      <PageHeader
        title="Practice"
        crumbs={[{ label: "Home", href: "/" }, { label: "Practice" }]}
        description="Exam-style questions for every topic at three difficulties, and every past paper for your exam board."
      />
      <PracticeTabs counts={questionCounts()} papers={getPaperCatalogue()} subjects={getSubjectSummaries()} boardLinks={getBoardPaperLinks()} />
    </>
  );
}
