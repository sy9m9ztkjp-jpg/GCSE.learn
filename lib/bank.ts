import "server-only";
import { getQuestionBank } from "@/lib/practice";
import { getKnowledge, knowledgeKeys, questionsFromKnowledge, topicKeys } from "@/lib/knowledge";
import { generateMathsBank } from "@/lib/generators/maths";
import { generateScienceBank } from "@/lib/generators/science";
import { getSubject, getSubjects } from "@/lib/content";
import { listNoteKeys } from "@/lib/notes";
import type { BankQuestion } from "@/lib/practice-types";
import type { BoardId, Topic } from "@/lib/types";

/*
 * One place that knows every question: hand-written files, questions built
 * from topic knowledge, and the maths and science generators.
 */
let all: BankQuestion[] | null = null;

function mathsTitles() {
  const m = getSubject("maths");
  return Object.fromEntries((m?.boards.aqa?.papers ?? []).flatMap((p) => p.topics.map((t) => [t.id, t.title])));
}
function scienceTitles() {
  return Object.fromEntries(
    ["biology", "chemistry", "physics"].flatMap((id) =>
      (getSubject(id)?.boards.aqa?.papers ?? []).flatMap((p) => p.topics.map((t) => [`${id}/${t.id}`, t.title])),
    ),
  );
}

export function getAllQuestions(): BankQuestion[] {
  if (!all) {
    all = [
      ...getQuestionBank(),
      ...knowledgeKeys().flatMap(questionsFromKnowledge),
      ...generateMathsBank(mathsTitles()),
      ...generateScienceBank(scienceTitles()),
    ];
  }
  return all;
}

/**
 * Questions that belong to a subject's question bank. Combined Science has
 * none of its own: it gathers Biology, Chemistry and Physics.
 */
export function questionsForSubject(subject: string): BankQuestion[] {
  const src = subject === "combined-science" ? ["biology", "chemistry", "physics"] : [subject];
  return getAllQuestions().filter((q) => src.includes(q.subject));
}

/** Questions for one topic page on one board, including any shared knowledge it draws on. */
export function questionsForTopic(subject: string, board: BoardId, topic: Topic): BankQuestion[] {
  const keys = new Set(topicKeys(subject, topic));
  return getAllQuestions().filter((q) => keys.has(`${q.subject}/${q.topic}`) && (q.board === "all" || q.board === board));
}

/** Counts for every subject, for cards and filters. */
export function questionCounts(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const s of getSubjects()) out[s.id] = questionsForSubject(s.id).length;
  return out;
}

export { getKnowledge, topicKeys };

/** "subject/board/topic" for every topic page that has notes (written MDX or topic knowledge). */
export function notedTopicKeys(): string[] {
  const mdx = new Set(listNoteKeys());
  const out: string[] = [];
  for (const s of getSubjects())
    for (const [board, spec] of Object.entries(s.boards) as [BoardId, NonNullable<(typeof s.boards)[BoardId]>][])
      for (const p of spec.papers)
        for (const t of p.topics) {
          const key = `${s.id}/${board}/${t.id}`;
          if (mdx.has(key) || topicKeys(s.id, t).some((k) => getKnowledge(k))) out.push(key);
        }
  return out;
}
