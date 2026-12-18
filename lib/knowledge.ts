import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getSubjects } from "@/lib/content";
import type { Knowledge } from "@/lib/knowledge-types";
import type { BankQuestion } from "@/lib/practice-types";
import type { Topic } from "@/lib/types";

const ROOT = path.join(process.cwd(), "content", "knowledge");
const cache = new Map<string, Knowledge | null>();

/** Knowledge for "subject/topic", or null. */
export function getKnowledge(key: string): Knowledge | null {
  if (cache.has(key)) return cache.get(key)!;
  const file = path.join(ROOT, `${key}.json`);
  const k = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Knowledge) : null;
  cache.set(key, k);
  return k;
}

/** Every knowledge key that exists, e.g. "biology/cell-biology". */
export function knowledgeKeys(): string[] {
  if (!fs.existsSync(ROOT)) return [];
  return fs.readdirSync(ROOT).flatMap((s) =>
    fs
      .readdirSync(path.join(ROOT, s))
      .filter((f) => f.endsWith(".json"))
      .map((f) => `${s}/${f.slice(0, -5)}`),
  );
}

/**
 * Which knowledge a topic uses: its own "subject/topic" plus anything in
 * `draws` (ids in the same subject, or "subject/topic" for another subject,
 * which is how Combined Science reuses Biology, Chemistry and Physics).
 */
export function topicKeys(subject: string, topic: Pick<Topic, "id" | "draws">): string[] {
  const own = `${subject}/${topic.id}`;
  const extra = (topic.draws ?? []).map((d) => (d.includes("/") ? d : `${subject}/${d}`));
  return [...new Set([own, ...extra])];
}

function titleFor(key: string) {
  const [s, t] = key.split("/");
  const subj = getSubjects().find((x) => x.id === s);
  return (
    Object.values(subj?.boards ?? {})
      .flatMap((b) => b!.papers.flatMap((p) => p.topics))
      .find((x) => x.id === t)?.title ?? t.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())
  );
}

/** Exam-style questions built from one knowledge file. */
export function questionsFromKnowledge(key: string): BankQuestion[] {
  const k = getKnowledge(key);
  if (!k) return [];
  const [subject, topic] = key.split("/");
  const topicTitle = titleFor(key);
  const base = { subject, topic, topicTitle, board: "all", calculator: false } as const;
  const out: BankQuestion[] = k.qs.map(([d, marks, text, ms, tier], i) => ({
    ...base,
    id: `k-${subject}-${topic}-${i}`,
    tier: tier === "f" ? "foundation" : tier === "h" ? "higher" : "both",
    difficulty: d,
    parts: [
      {
        text,
        marks,
        answer:
          ms.length > marks
            ? `Credit any ${marks} of the points below.`
            : ms.length < marks
              ? "Marked in levels: tick each point your answer develops well. Each one is worth about " + Math.round((marks / ms.length) * 10) / 10 + " marks."
              : ms.join(" "),
        markScheme: ms,
      },
    ],
  }));
  // Every key term becomes a multiple-choice question: the right meaning plus
  // three others from the same topic (or, for short lists, the same subject).
  const own = k.terms.map(([, d]) => d);
  const pool = own.length >= 4 ? own : [...own, ...siblingDefs(subject, topic)];
  k.terms.forEach(([term, def], i) => {
    const id = `k-${subject}-${topic}-t${i}`;
    const others = shuffle(Array.from(new Set(pool.filter((d) => d !== def))), id).slice(0, 3);
    const choices = others.length === 3 ? shuffle([def, ...others], id + "c") : undefined;
    out.push({
      ...base,
      id,
      tier: "both",
      difficulty: 1,
      parts: [
        {
          text:
            k.termStyle === "translate"
              ? `What does "${term}" mean in English?`
              : choices
                ? `Which of these is the meaning of "${term}"?`
                : `Define the term "${term}".`,
          marks: 1,
          answer: def,
          markScheme: [def],
          choices,
        },
      ],
    });
  });
  return out;
}

/** Deterministic shuffle so options stay in the same order between builds. */
function shuffle<T>(xs: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Definitions from the subject's other topics, used to pad short term lists. */
function siblingDefs(subject: string, topic: string): string[] {
  return knowledgeKeys()
    .filter((key) => key.startsWith(`${subject}/`) && key !== `${subject}/${topic}`)
    .sort()
    .flatMap((key) => getKnowledge(key)?.terms.map(([, d]) => d) ?? []);
}

/** All knowledge questions for a subject (including Combined Science draws handled by callers). */
export function knowledgeQuestionsFor(subject: string): BankQuestion[] {
  return knowledgeKeys()
    .filter((k) => k.startsWith(`${subject}/`))
    .flatMap(questionsFromKnowledge);
}
