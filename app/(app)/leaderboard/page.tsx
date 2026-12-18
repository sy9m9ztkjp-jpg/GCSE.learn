import { PageHeader } from "@/components/shell/page-header";
import { Leaderboard } from "@/components/leaderboard/leaderboard";

export const metadata = { title: "School leaderboard" };

export default function LeaderboardPage() {
  return (
    <>
      <PageHeader
        title="Leaderboard"
        crumbs={[{ label: "Home", href: "/" }, { label: "Leaderboard" }]}
        description="Every lesson, question and flashcard earns XP for you and your school."
        stickers={[
          ["star", "sun"],
          ["rocket", "ember"],
          ["check", "violet"],
        ]}
      />
      <Leaderboard />
    </>
  );
}
