import { PageHeader } from "@/components/shell/page-header";
import { XpOverview } from "@/components/xp/xp-overview";

export const metadata = { title: "Your XP" };

export default function XpPage() {
  return (
    <>
      <PageHeader
        title="Your XP"
        crumbs={[{ label: "Home", href: "/" }, { label: "XP" }]}
        description="Earn XP for every lesson, question and flashcard. Hit your daily goal to keep your streak going."
        stickers={[
          ["bolt", "sun"],
          ["star", "violet"],
          ["rocket", "ember"],
        ]}
      />
      <XpOverview />
    </>
  );
}
