import { PageHeader } from "@/components/shell/page-header";
import { ReviewSession } from "@/components/study/review-session";
import { getSubjectSummaries } from "@/lib/content";
import { getDecks } from "@/lib/study";

export const metadata = { title: "Review" };

export default function ReviewPage() {
  return (
    <>
      <PageHeader
        title="Review"
        crumbs={[{ label: "Home", href: "/" }, { label: "Review" }]}
        description="Flashcards from your subjects, scheduled so you see each one just before you'd forget it."
        stickers={[
          ["book", "lavender"],
          ["brain", "mint"],
          ["clock", "sun"],
        ]}
      />
      <ReviewSession decks={getDecks()} subjects={getSubjectSummaries()} />
    </>
  );
}
