import { PageHeader } from "@/components/shell/page-header";
import { QuizRunner } from "@/components/study/quiz-runner";
import { getSubjectSummaries } from "@/lib/content";
import { getDecks } from "@/lib/study";

export const metadata = { title: "Quiz" };

export default function QuizPage() {
  return (
    <>
      <PageHeader
        title="Quick quiz"
        crumbs={[{ label: "Home", href: "/" }, { label: "Subjects", href: "/subjects" }, { label: "Quiz" }]}
        stickers={[
          ["bolt", "sun"],
          ["check", "violet"],
          ["star", "blue"],
        ]}
      />
      <QuizRunner decks={getDecks()} subjects={getSubjectSummaries()} />
    </>
  );
}
