import { Dashboard } from "@/components/dashboard/dashboard";
import { getSubjectSummaries, getTopicIndex } from "@/lib/content";
import { getDecks } from "@/lib/study";
import { getQuestionBank } from "@/lib/practice";
import { listNoteKeys } from "@/lib/notes";
import { generateMathsBank } from "@/lib/generators/maths";
import { generateScienceBank } from "@/lib/generators/science";

export default function HomePage() {
  const decks = getDecks();
  const uniqueCards = new Set(decks.flatMap((d) => d.cards.map((c) => c.id))).size;
  return (
    <Dashboard
      subjects={getSubjectSummaries()}
      topics={getTopicIndex()}
      deckCards={decks.map((d) => ({ subject: d.subject, board: d.board, ids: d.cards.map((c) => c.id) }))}
      stats={{
        questions: getQuestionBank().length + generateMathsBank({}).length + generateScienceBank({}).length,
        flashcards: uniqueCards,
        subjects: getSubjectSummaries().length,
        notes: listNoteKeys().length,
      }}
    />
  );
}
