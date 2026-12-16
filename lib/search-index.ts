import "server-only";
import { getSubjects, getTopicIndex } from "@/lib/content";
import { getNote, listNoteKeys } from "@/lib/notes";
import { getPaperCatalogue } from "@/lib/practice";
import { BOARDS, type BoardId } from "@/lib/types";

export interface SearchItem {
  group: "Pages" | "Subjects" | "Topics" | "Notes" | "Past papers";
  title: string;
  hint?: string;
  href: string;
  keywords?: string;
}

/** Everything the Ctrl/Cmd+K search can find, built once at build time. */
export function getSearchIndex(): SearchItem[] {
  const subjects = getSubjects();
  const name = (id: string) => subjects.find((s) => s.id === id)?.name ?? id;
  const items: SearchItem[] = [
    { group: "Pages", title: "Home", href: "/" },
    { group: "Pages", title: "Review flashcards", href: "/review", keywords: "spaced repetition cards due" },
    { group: "Pages", title: "Question bank", href: "/practice", keywords: "practice exam questions" },
    { group: "Pages", title: "Past papers", href: "/practice#papers", keywords: "mark schemes" },
    { group: "Pages", title: "Planner", href: "/planner", keywords: "timetable exam dates countdown" },
    { group: "Pages", title: "Settings", href: "/settings", keywords: "theme dark mode dyslexia font boards" },
  ];
  subjects.forEach((s) => items.push({ group: "Subjects", title: s.name, href: `/subjects/${s.id}`, hint: Object.keys(s.boards).map((b) => BOARDS[b as BoardId].short).join(", ") }));
  getTopicIndex().forEach((t) =>
    items.push({ group: "Topics", title: t.title, hint: `${name(t.subject)} · ${BOARDS[t.board].short}`, href: t.href, keywords: name(t.subject) }),
  );
  listNoteKeys().forEach((k) => {
    const [subject, board, topic] = k.split("/");
    const note = getNote(subject, board, topic);
    note?.headings.forEach((h) =>
      items.push({ group: "Notes", title: h.title, hint: `${note.title} · ${name(subject)}`, href: `/subjects/${subject}/${board}/${topic}#${h.id}` }),
    );
  });
  const seen = new Set<string>();
  getPaperCatalogue().forEach((p) => {
    const k = `${p.board}-${p.subject}`;
    if (seen.has(k)) return;
    seen.add(k);
    items.push({ group: "Past papers", title: `${BOARDS[p.board as BoardId].short} ${name(p.subject)} past papers`, href: `/subjects/${p.subject}#papers`, keywords: "mark scheme exam" });
  });
  return items;
}
