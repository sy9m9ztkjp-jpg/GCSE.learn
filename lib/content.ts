import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { BoardId, Subject, SubjectSummary } from "@/lib/types";
import type { TopicIndexItem } from "@/lib/content-types";
export type { TopicIndexItem };

/*
 * Content loader. Runs at build time on the server: it reads the JSON files in
 * /content, so adding a subject is just adding a folder — no code changes.
 */
const CONTENT = path.join(process.cwd(), "content");

let cache: Subject[] | null = null;

export function getSubjects(): Subject[] {
  if (cache) return cache;
  const dir = path.join(CONTENT, "subjects");
  cache = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => JSON.parse(fs.readFileSync(path.join(dir, d.name, "subject.json"), "utf8")) as Subject)
    .sort((a, b) => a.order - b.order);
  return cache;
}

export function getSubject(id: string): Subject | undefined {
  return getSubjects().find((s) => s.id === id);
}

/** The slimmed-down list client components need (no topic trees). */
export function getSubjectSummaries(): SubjectSummary[] {
  return getSubjects().map(({ id, name, icon, group, order, boards, level }) => ({
    id,
    name,
    icon,
    group,
    order,
    level: level ?? "gcse",
    boards: Object.keys(boards) as BoardId[],
    labels: Object.fromEntries(
      (Object.entries(boards) as [BoardId, { label?: string }][]).filter(([, b]) => b.label).map(([k, b]) => [k, b.label!]),
    ) as Partial<Record<BoardId, string>>,
  }));
}


/** A flat list of every topic on every board, for the dashboard, planner and search. */
export function getTopicIndex(): TopicIndexItem[] {
  return getSubjects().flatMap((s) =>
    (Object.entries(s.boards) as [BoardId, NonNullable<Subject["boards"][BoardId]>][]).flatMap(([board, spec]) =>
      spec.papers.flatMap((p) =>
        p.topics.map((t) => ({
          key: `${s.id}/${board}/${t.id}`,
          subject: s.id,
          board,
          topic: t.id,
          title: t.title,
          href: `/subjects/${s.id}/${board}/${t.id}`,
          ...(t.group ? { group: t.group } : {}),
        })),
      ),
    ),
  );
}
