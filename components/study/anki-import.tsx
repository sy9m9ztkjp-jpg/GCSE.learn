"use client";

import { useState } from "react";
import { ExternalLink, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseAnkiText } from "@/lib/anki-import";
import type { Deck } from "@/lib/study-types";
import type { SubjectSummary } from "@/lib/types";

/**
 * Bring your own Anki deck. Students download a shared deck on AnkiWeb (or
 * use their own), export it from Anki as "Notes in Plain Text", and import
 * the file here. It is read in the browser and saved on this device only.
 */
export function AnkiImport({
  subjects,
  mySubjects,
  onImport,
}: {
  subjects: SubjectSummary[];
  mySubjects: string[];
  onImport: (deck: Deck) => void;
}) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState(mySubjects[0] ?? "custom");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      if (/\.(apkg|colpkg)$/i.test(file.name)) {
        setMsg({ ok: false, text: "That's an Anki package. Open it in Anki first, then export it as Notes in Plain Text (.txt) and import that file." });
        return;
      }
      if (file.size > 5_000_000) {
        setMsg({ ok: false, text: "That file is over 5 MB. Export a smaller deck, without media." });
        return;
      }
      const { cards, skipped } = parseAnkiText(await file.text());
      if (!cards.length) {
        setMsg({ ok: false, text: "No cards found. Check the file has a front and a back on each line." });
        return;
      }
      const id = `${Date.now().toString(36)}`;
      const title = name.trim() || file.name.replace(/\.[^.]+$/, "");
      onImport({
        key: `custom/${id}`,
        subject,
        board: "all",
        topic: `anki-${id}`,
        topicTitle: title,
        cards: cards.map((c, i) => ({ ...c, id: `anki-${id}-${i}` })),
      });
      setName("");
      setMsg({ ok: true, text: `Imported ${cards.length} cards into “${title}”${skipped ? `. ${skipped} lines were skipped` : ""}.` });
    } finally {
      setBusy(false);
    }
  };

  const mine = subjects.filter((s) => mySubjects.includes(s.id));
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex list-decimal flex-col gap-2 pl-5 text-ink-soft">
        <li>
          Find a deck on{" "}
          <a href="https://ankiweb.net/shared/decks/gcse" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-ink underline underline-offset-4">
            AnkiWeb shared decks <ExternalLink className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens ankiweb.net)</span>
          </a>
          . Search your board and subject, for example “AQA biology”, and pick one with lots of ratings.
        </li>
        <li>Download it and open it in the Anki app on a computer.</li>
        <li>In Anki choose File, Export, then “Notes in Plain Text (.txt)”.</li>
        <li>Import the .txt file below. A CSV with front and back columns works too.</li>
      </ol>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold">
          Deck name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Uses the file name if empty"
            maxLength={60}
            className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-bold">
          Subject
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className="h-12 rounded-input border border-line bg-surface px-3 text-base font-medium">
            {mine.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
            <option value="custom">Other</option>
          </select>
        </label>
      </div>
      <Button asChild variant="violet" className="self-start" disabled={busy}>
        <label className="cursor-pointer">
          <Upload /> {busy ? "Reading…" : "Choose a file to import"}
          <input type="file" accept=".txt,.csv,.tsv,.apkg,text/plain,text/csv" className="sr-only" onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              void onFile(f);
            }} />
        </label>
      </Button>
      {msg && (
        <p role={msg.ok ? "status" : "alert"} className={msg.ok ? "font-bold" : "rounded-card border border-line bg-rag-red px-4 py-3 font-bold text-on-subject"}>
          {msg.text}
        </p>
      )}
      <p className="text-sm text-ink-soft">
        Shared decks are made by other students, so check them against your specification. Imported decks stay on this device and use the same spaced repetition as ours.
      </p>
    </div>
  );
}
