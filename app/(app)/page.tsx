import { Dashboard } from "@/components/dashboard/dashboard";
import { getSubjectSummaries, getTopicIndex } from "@/lib/content";
import { getDecks } from "@/lib/study";
import { getAllQuestions, notedTopicKeys } from "@/lib/bank";

export default function HomePage() {
  const decks = getDecks();
  const uniqueCards = new Set(decks.flatMap((d) => d.cards.map((c) => c.id))).size;
  return (
    <Dashboard
      subjects={getSubjectSummaries()}
      topics={getTopicIndex()}
      deckCards={decks.map((d) => ({ subject: d.subject, board: d.board, ids: d.cards.map((c) => c.id) }))}
      stats={{
        questions: getAllQuestions().length,
        flashcards: uniqueCards,
        subjects: getSubjectSummaries().length,
        notes: new Set(notedTopicKeys().map((k) => k.split("/").filter((_, i) => i !== 1).join("/"))).size,
      }}
    />
  );
}
