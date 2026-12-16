import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getSubjects } from "@/lib/content";
import type { Deck, Flashcard } from "@/lib/study-types";

const ROOT = path.join(process.cwd(), "content", "flashcards");

/** Every flashcard deck, with topic titles looked up from the subject files. */
export function getDecks(): Deck[] {
  if (!fs.existsSync(ROOT)) return [];
  const subjects = getSubjects();
  const decks: Deck[] = [];
  for (const subject of fs.readdirSync(ROOT)) {
    const s = subjects.find((x) => x.id === subject);
    if (!s) continue;
    const topics = Object.values(s.boards).flatMap((b) => b!.papers.flatMap((p) => p.topics));
    for (const board of fs.readdirSync(path.join(ROOT, subject))) {
      for (const file of fs.readdirSync(path.join(ROOT, subject, board))) {
        if (!file.endsWith(".json")) continue;
        const topic = file.slice(0, -5);
        const cards = JSON.parse(fs.readFileSync(path.join(ROOT, subject, board, file), "utf8")) as Flashcard[];
        decks.push({
          key: `${subject}/${board}/${topic}`,
          subject,
          board,
          topic,
          topicTitle: topics.find((t) => t.id === topic)?.title ?? topic,
          cards,
        });
      }
    }
  }

  // Combined Science reuses the separate-science decks: "bio-cell-biology"
  // maps to biology/aqa/cell-biology. Card ids are shared, so progress is too.
  const combined = subjects.find((s) => s.id === "combined-science")?.boards.aqa;
  const prefixes: Record<string, string> = { bio: "biology", chem: "chemistry", phys: "physics" };
  combined?.papers.forEach((p) =>
    p.topics.forEach((t) => {
      const [pre, ...rest] = t.id.split("-");
      const base = decks.find((d) => d.subject === prefixes[pre] && d.board === "aqa" && d.topic === rest.join("-"));
      if (base) decks.push({ ...base, key: `combined-science/aqa/${t.id}`, subject: "combined-science", topic: t.id, topicTitle: t.title });
    }),
  );
  return decks;
}

/** Decks for one topic page: the board's own plus any marked "all". */
export function getTopicDeck(subject: string, board: string, topic: string) {
  return getDecks().find((d) => d.subject === subject && d.topic === topic && (d.board === board || d.board === "all"));
}
