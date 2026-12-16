import { PageHeader } from "@/components/shell/page-header";
import { PracticeTabs } from "@/components/practice/practice-tabs";
import { getSubject, getSubjectSummaries } from "@/lib/content";
import { getBoardPaperLinks, getPaperCatalogue, getQuestionBank } from "@/lib/practice";

export const metadata = { title: "Practice" };

function mathsTopicTitles() {
  const m = getSubject("maths");
  return Object.fromEntries((m?.boards.aqa?.papers ?? []).flatMap((p) => p.topics.map((t) => [t.id, t.title])));
}

function scienceTopicTitles() {
  return Object.fromEntries(
    ["biology", "chemistry", "physics"].flatMap((id) =>
      (getSubject(id)?.boards.aqa?.papers ?? []).flatMap((p) => p.topics.map((t) => [`${id}/${t.id}`, t.title])),
    ),
  );
}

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
        mathsTopicTitles={mathsTopicTitles()}
        scienceTopicTitles={scienceTopicTitles()}
      />
    </>
  );
}
