import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getSubjects } from "@/lib/content";
import { getKnowledge, knowledgeKeys, topicKeys } from "@/lib/knowledge";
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
          subtopic: "Core cards",
          cards,
        });
      }
    }
  }

  // Community Anki decks, imported by scripts/import_anki.py into
  // content/flashcards-anki/<subject>.json, already split into subtopics.
  const ANKI = path.join(process.cwd(), "content", "flashcards-anki");
  if (fs.existsSync(ANKI))
    for (const file of fs.readdirSync(ANKI)) {
      if (!file.endsWith(".json")) continue;
      const subject = file.slice(0, -5);
      const s = subjects.find((x) => x.id === subject);
      if (!s) continue;
      const list = JSON.parse(fs.readFileSync(path.join(ANKI, file), "utf8")) as {
        topic: string;
        topicTitle?: string | null;
        group: string;
        subtopic: string;
        source: string;
        cards: Flashcard[];
      }[];
      for (const d of list) {
        const title =
          d.topicTitle ??
          Object.values(s.boards)
            .flatMap((b) => b!.papers.flatMap((p) => p.topics))
            .find((t) => t.id === d.topic)?.title ??
          d.topic;
        decks.push({
          key: `anki/${subject}/${d.topic}/${d.group}/${d.subtopic}`.toLowerCase().replace(/[^a-z0-9/]+/g, "-"),
          subject,
          // Set texts are the same on every board; the poetry anthology and science specs are AQA's.
          board: subject === "english-literature" && d.topic !== "power-and-conflict-poetry" ? "all" : "aqa",
          topic: d.topic,
          topicTitle: title,
          group: d.group,
          subtopic: d.subtopic,
          source: d.source,
          cards: d.cards,
        });
      }
    }

  // Decks built from topic knowledge: every key term becomes a card.
  for (const key of knowledgeKeys()) {
    const k = getKnowledge(key);
    if (!k || k.terms.length < 3) continue;
    const [subject, topic] = key.split("/");
    const s = subjects.find((x) => x.id === subject);
    const title =
      Object.values(s?.boards ?? {})
        .flatMap((b) => b!.papers.flatMap((p) => p.topics))
        .find((t) => t.id === topic)?.title ?? topic.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
    decks.push({
      key: `k/${subject}/${topic}`,
      subject,
      board: "all",
      topic,
      topicTitle: title,
      group: "Key terms",
      subtopic: "Key terms",
      cards: k.terms.map(([front, back], i) => ({ id: `kt-${subject}-${topic}-${i}`, front, back })),
    });
  }

  // Topics that draw on shared knowledge (Combined Science, OCR B and so on)
  // reuse those decks under their own subject, board and topic. Card ids are
  // shared, so progress is too.
  const base = [...decks];
  for (const s of subjects)
    for (const [board, spec] of Object.entries(s.boards))
      for (const p of spec!.papers)
        for (const t of p.topics) {
          if (!t.draws?.length) continue;
          const keys = new Set(topicKeys(s.id, t).slice(1));
          base
            .filter((d) => keys.has(`${d.subject}/${d.topic}`) && (d.board === "all" || d.board === board || (d.board === "aqa" && board !== "aqa")))
            .forEach((d) =>
              decks.push({ ...d, key: `${s.id}/${board}/${t.id}/${d.key}`, subject: s.id, board, topic: t.id, topicTitle: t.title }),
            );
        }
  return decks;
}

/** Decks for one topic page: the board's own plus any marked "all". */
let cached: Deck[] | null = null;
function allDecks() {
  return (cached ??= getDecks());
}

/** Decks for one topic page: the board's own, any marked "all", and decks it draws on. */
export function getTopicDecks(subject: string, board: string, topic: string) {
  return allDecks().filter((d) => d.subject === subject && d.topic === topic && (d.board === board || d.board === "all"));
}
