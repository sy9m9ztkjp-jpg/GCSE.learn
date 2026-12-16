import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugify } from "@/lib/slug";

/*
 * Revision notes live at content/notes/<subject>/<board>/<topic>.mdx.
 * Dropping a new file there publishes it on the next build; topics without a
 * file show a clearly labelled placeholder instead.
 */
const NOTES = path.join(process.cwd(), "content", "notes");

import type { Heading } from "@/lib/notes-types";
export type { Heading };

export interface Note {
  title: string;
  summary?: string;
  body: string;
  headings: Heading[];
}

export function getNote(subject: string, board: string, topic: string): Note | null {
  const file = path.join(NOTES, subject, board, `${topic}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  // "## " headings become the "On this page" list; ids match the <h2> renderer.
  const headings = [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({ id: slugify(m[1]), title: m[1].trim() }));
  return { title: String(data.title ?? topic), summary: data.summary, body: content, headings };
}

/** Keys ("subject/board/topic") of every topic that has notes written. */
export function listNoteKeys(): string[] {
  if (!fs.existsSync(NOTES)) return [];
  const keys: string[] = [];
  for (const subject of fs.readdirSync(NOTES)) {
    const sDir = path.join(NOTES, subject);
    if (!fs.statSync(sDir).isDirectory()) continue;
    for (const board of fs.readdirSync(sDir)) {
      const bDir = path.join(sDir, board);
      if (!fs.statSync(bDir).isDirectory()) continue;
      for (const f of fs.readdirSync(bDir)) if (f.endsWith(".mdx")) keys.push(`${subject}/${board}/${f.slice(0, -4)}`);
    }
  }
  return keys;
}
