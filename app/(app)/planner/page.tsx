import { PageHeader } from "@/components/shell/page-header";
import { Planner } from "@/components/planner/planner";
import { getSubjectSummaries, getTopicIndex } from "@/lib/content";

export const metadata = { title: "Planner" };

export default function PlannerPage() {
  return (
    <>
      <PageHeader
        title="Planner"
        crumbs={[{ label: "Home", href: "/" }, { label: "Planner" }]}
        description="Count down to every exam and plan your week around your weakest topics."
        stickers={[
          ["clock", "sun"],
          ["pencil", "blue"],
          ["check", "mint"],
        ]}
      />
      <Planner subjects={getSubjectSummaries()} topics={getTopicIndex()} />
    </>
  );
}
