import { Dashboard } from "@/components/dashboard/dashboard";
import { Landing } from "@/components/home/landing";
import { HomeSwitch } from "@/components/home/home-switch";
import { getSubjectSummaries, getTopicIndex } from "@/lib/content";
import { getDecks } from "@/lib/study";
import { getAllQuestions, notedTopicKeys } from "@/lib/bank";

export const metadata = {
  title: { absolute: "Dot.Learn: free GCSE and A-level revision" },
};

export default function HomePage() {
  const decks = getDecks();
  const uniqueCards = new Set(decks.flatMap((d) => d.cards.map((c) => c.id))).size;
  const stats = {
    questions: getAllQuestions().length,
    flashcards: uniqueCards,
    subjects: getSubjectSummaries().length,
    notes: new Set(notedTopicKeys().map((k) => k.split("/").filter((_, i) => i !== 1).join("/"))).size,
  };
  return (
    <HomeSwitch
      landing={<Landing stats={stats} subjects={getSubjectSummaries()} />}
      dashboard={
    <Dashboard
      subjects={getSubjectSummaries()}
      topics={getTopicIndex()}
      deckCards={decks.map((d) => ({ subject: d.subject, board: d.board, ids: d.cards.map((c) => c.id) }))}
      stats={stats}
    />
      }
    />
  );
}
