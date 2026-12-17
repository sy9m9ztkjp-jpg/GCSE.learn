import { PageHeader } from "@/components/shell/page-header";
import { TutorChat } from "@/components/tutor/tutor-chat";
import { getSubjectSummaries } from "@/lib/content";

export const metadata = { title: "AI tutor" };

export default function TutorPage() {
  return (
    <>
      <PageHeader
        title="Tutor"
        crumbs={[{ label: "Home", href: "/" }, { label: "Tutor" }]}
        description="Stuck on something? Ask the AI tutor. It coaches you to the answer and tells you what examiners reward."
        stickers={[
          ["brain", "mint"],
          ["bulb", "sun"],
          ["star", "lavender"],
        ]}
      />
      <TutorChat subjects={getSubjectSummaries()} />
    </>
  );
}
