import "server-only";
import { getKnowledge, topicKeys } from "@/lib/knowledge";
import { getDecks } from "@/lib/study";
import { questionsForTopic } from "@/lib/bank";
import type { LessonItem, McqItem } from "@/lib/lesson-types";
import type { BoardId, Topic } from "@/lib/types";

/** Deterministic shuffle so the page builds the same way every time; the client re-shuffles. */
function seeded<T>(arr: T[], seed: number) {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * The pool a topic lesson draws from: multiple-choice questions built from
 * key terms and flashcards, plus written exam-style questions.
 */
export function lessonPool(subject: string, board: BoardId, topic: Topic): LessonItem[] {
  const keys = topicKeys(subject, topic);
  const pairs: [string, string, string][] = []; // [front/term, back/definition, id]
  keys.forEach((k) => getKnowledge(k)?.terms.forEach(([t, d], i) => pairs.push([t, d, `${k}#t${i}`])));
  const keySet = new Set(keys);
  getDecks()
    .filter((d) => keySet.has(`${d.subject}/${d.topic}`) && (d.board === "all" || d.board === board))
    .forEach((d) => d.cards.forEach((c) => pairs.push([c.front, c.back, c.id])));

  const mcq: McqItem[] = [];
  if (pairs.length >= 4) {
    pairs.forEach(([front, back, id], i) => {
      const others = seeded(
        pairs.filter((_, j) => j !== i),
        hash(id),
      );
      // Short fronts read like terms: ask for the term from its meaning. Longer
      // fronts are questions: ask for the answer.
      const termLike = front.length <= 40 && !front.trim().endsWith("?");
      if (termLike) {
        const opts = seeded([front, ...others.slice(0, 3).map((o) => o[0])], hash(id + "a"));
        if (new Set(opts).size === 4) mcq.push({ kind: "mcq", id: `${id}-a`, prompt: `Which term matches this?\n\n${back}`, options: opts, answer: opts.indexOf(front) });
      }
      const opts2 = seeded([back, ...others.slice(0, 3).map((o) => o[1])], hash(id + "b"));
      if (new Set(opts2).size === 4) mcq.push({
        kind: "mcq",
        id: `${id}-b`,
        prompt: termLike ? `What does "${front}" mean?` : front,
        options: opts2,
        answer: opts2.indexOf(back),
      });
    });
  }
  const written: LessonItem[] = questionsForTopic(subject, board, topic)
    .filter((q) => q.parts.reduce((n, p) => n + p.marks, 0) <= 6)
    .map((q) => ({ kind: "written", id: q.id, q }));
  return [...seeded(mcq, hash(topic.id)).slice(0, 60), ...seeded(written, hash(topic.id + "w")).slice(0, 30)];
}
