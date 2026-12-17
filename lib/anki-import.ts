import type { Flashcard } from "@/lib/study-types";

/**
 * Reads a deck exported from Anki as "Notes in Plain Text" (.txt), or any
 * CSV/TSV with front and back columns. Anki's export starts with "#key:value"
 * header lines, e.g. "#separator:tab", "#html:true", "#guid column:1".
 * Runs in the browser only; nothing is uploaded.
 */
const SEPARATORS: Record<string, string> = { tab: "\t", comma: ",", semicolon: ";", pipe: "|", space: " ", colon: ":" };

function splitRow(line: string, sep: string): string[] {
  // Quoted fields ("a, b") are allowed, with "" for a literal quote.
  const out: string[] = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"' && cur === "") q = true;
    else if (c === sep) {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out;
}

function clean(s: string, html: boolean) {
  let t = s.replace(/\[sound:[^\]]*\]/g, "");
  if (html) {
    t = t.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(div|p|li)>/gi, "\n");
    const doc = new DOMParser().parseFromString(t, "text/html");
    t = doc.body.textContent ?? "";
  }
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

export interface ImportResult {
  cards: Omit<Flashcard, "id">[];
  skipped: number;
}

export function parseAnkiText(text: string): ImportResult {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  let sep: string | null = null;
  let html = /<[a-z][\s\S]*>/i.test(text);
  const ignore = new Set<number>(); // 0-based columns that aren't card text
  const rows: string[] = [];
  for (const line of lines) {
    const h = line.match(/^#([a-z ]+):(.*)$/i);
    if (h) {
      const [key, val] = [h[1].trim().toLowerCase(), h[2].trim()];
      if (key === "separator") sep = SEPARATORS[val.toLowerCase()] ?? val;
      else if (key === "html") html = val === "true";
      else if (key.endsWith("column")) ignore.add(Number(val) - 1);
      continue;
    }
    if (line.trim()) rows.push(line);
  }
  if (!sep) sep = rows.some((r) => r.includes("\t")) ? "\t" : rows.some((r) => r.includes(";")) && !rows.some((r) => r.includes(",")) ? ";" : ",";

  const cards: Omit<Flashcard, "id">[] = [];
  let skipped = 0;
  for (const row of rows) {
    const fields = splitRow(row, sep).filter((_, i) => !ignore.has(i));
    let front = clean(fields[0] ?? "", html);
    let back = clean(fields[1] ?? "", html);
    // Cloze notes: hide the deletions on the front, show them on the back.
    if (/\{\{c\d+::/.test(front)) {
      const full = front.replace(/\{\{c\d+::(.*?)(::.*?)?\}\}/g, "$1");
      front = front.replace(/\{\{c\d+::(.*?)(::(.*?))?\}\}/g, (_m, _a, _b, hint) => (hint ? `[${hint}]` : "[…]"));
      back = back ? `${full}\n\n${back}` : full;
    }
    if (cards.length === 0 && /^(front|question|term)$/i.test(front) && /^(back|answer|definition)$/i.test(back)) continue; // header row
    if (!front || !back) {
      skipped++;
      continue;
    }
    cards.push({ front: front.slice(0, 600), back: back.slice(0, 1500) });
  }
  return { cards: cards.slice(0, 3000), skipped: skipped + Math.max(0, cards.length - 3000) };
}
