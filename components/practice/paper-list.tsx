"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ExternalLink, FileText } from "lucide-react";
import { ChipGroup } from "@/components/ui/chips";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { useProfile } from "@/lib/profile";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import type { PaperEntry, PaperResult } from "@/lib/practice-types";
import { BOARDS, type BoardId, type SubjectSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Past papers by board, year, series and paper. Each row links to the board's
 * official page (we don't host papers) and has a "done" tick and a score box.
 * Pass `lockSubject` to show one subject only (the subject hub's Papers tab).
 */
export function PaperList({
  papers,
  subjects,
  boardLinks,
  lockSubject,
}: {
  papers: PaperEntry[];
  subjects: SubjectSummary[];
  boardLinks: Record<string, string>;
  lockSubject?: string;
}) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [results, setResults] = useStored<Record<string, PaperResult>>("papers", {});

  const available = subjects.filter((s) => papers.some((p) => p.subject === s.id));
  const [subject, setSubject] = useState(lockSubject ?? "");
  const [board, setBoard] = useState<string>("");
  const [tier, setTier] = useState("all");
  const [year, setYear] = useState("all");

  useEffect(() => {
    if (!hydrated || subject) return;
    const mine = profile.subjects.find((s) => available.some((a) => a.id === s.id))?.id;
    setSubject(mine ?? available[0]?.id ?? "");
  }, [hydrated, subject, profile.subjects, available]);

  const boardsForSubject = useMemo(
    () => [...new Set(papers.filter((p) => p.subject === subject).map((p) => p.board))],
    [papers, subject],
  );
  // Default to the student's board for this subject. Depends on plain strings
  // so picking a tier or year doesn't re-run it and undo the choice.
  const myBoard = profile.subjects.find((s) => s.id === subject)?.board ?? "";
  const boardList = boardsForSubject.join(",");
  useEffect(() => {
    if (!hydrated) return;
    const list = boardList ? boardList.split(",") : [];
    setBoard(myBoard && list.includes(myBoard) ? myBoard : list[0] ?? "");
    setTier("all");
    setYear("all");
  }, [hydrated, subject, boardList, myBoard]);

  const rows = papers.filter((p) => p.subject === subject && p.board === board);
  const tiers = [...new Set(rows.map((p) => p.tier).filter(Boolean))] as string[];
  const years = [...new Set(rows.map((p) => p.year))];
  const shown = rows.filter((p) => (tier === "all" || p.tier === tier) && (year === "all" || String(p.year) === year));
  const grouped = years
    .filter((y) => year === "all" || String(y) === year)
    .map((y) => ({ y, list: shown.filter((p) => p.year === y) }))
    .filter((g) => g.list.length);

  const doneRows = rows.filter((p) => results[p.key]?.done);
  const scored = doneRows.filter((p) => results[p.key]?.score !== undefined && (results[p.key]?.max ?? p.maxMarks));
  const avg = scored.length
    ? Math.round((scored.reduce((n, p) => n + results[p.key]!.score! / (results[p.key]!.max ?? p.maxMarks!), 0) / scored.length) * 100)
    : null;

  const update = (key: string, patch: Partial<PaperResult>) =>
    setResults((r) => ({ ...r, [key]: { ...r[key], ...patch, done: patch.done ?? r[key]?.done ?? false } }));

  if (!hydrated || (!subject && available.length)) return <Skeleton className="h-96" />;

  const subjectName = subjects.find((s) => s.id === subject)?.name;
  if (!rows.length && lockSubject) {
    return (
      <EmptyState
        icon={<FileText />}
        title="Papers for this subject are on the board's website"
        body="We haven't catalogued these papers yet. Your exam board publishes past papers and mark schemes for free."
        action={
          myBoard && boardLinks[myBoard] ? (
            <a href={boardLinks[myBoard]} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4">
              Open {BOARDS[myBoard as BoardId].name} past papers <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          ) : undefined
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-card border-2 border-line bg-surface p-5">
        {!lockSubject && (
          <ChipGroup label="Subject" value={subject} onChange={setSubject} options={available.map((s) => ({ value: s.id, label: s.name }))} />
        )}
        <div className="flex flex-wrap gap-x-8 gap-y-5">
          {boardsForSubject.length > 1 && (
            <ChipGroup
              label="Exam board"
              value={board}
              onChange={setBoard}
              options={boardsForSubject.map((b) => ({ value: b, label: BOARDS[b as BoardId].short }))}
            />
          )}
          {tiers.length > 1 && (
            <ChipGroup
              label="Tier"
              value={tier}
              onChange={setTier}
              options={[{ value: "all", label: "Both" }, ...tiers.map((t) => ({ value: t, label: t }))]}
            />
          )}
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink-soft">
            Year
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="h-10 rounded-input border-2 border-line bg-surface px-3 text-base font-normal text-ink"
            >
              <option value="all">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p role="status" className="font-semibold">
        {subjectName}: {doneRows.length} of {rows.length} papers done{avg !== null ? `, average ${avg}%` : ""}
      </p>

      {grouped.map(({ y, list }) => (
        <section key={y} aria-labelledby={`y-${y}`} className="flex flex-col gap-3">
          <h3 id={`y-${y}`} className="text-lg font-bold">
            June {y}
          </h3>
          <ul className="overflow-hidden rounded-card border-2 border-line bg-surface shadow-press-sm">
            {list.map((p) => {
              const r = results[p.key];
              const max = r?.max ?? p.maxMarks;
              return (
                <li key={p.key} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t-2 border-hair px-4 py-3 first:border-t-0 sm:flex-nowrap sm:px-5">
                  <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={!!r?.done}
                      onChange={(e) => update(p.key, { done: e.target.checked })}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-md border-2 border-line transition-colors",
                        r?.done ? "bg-rag-green text-on-subject" : "bg-surface",
                      )}
                    >
                      {r?.done && <Check className="size-4" strokeWidth={3} />}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-display font-bold">{p.name}</span>
                      <span className="text-sm text-ink-soft">
                        {p.tier ? `${p.tier} · ` : ""}
                        {BOARDS[p.board as BoardId].short} June {p.year}
                        <span className="sr-only">{r?.done ? ", done" : ", not done"}</span>
                      </span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <span className="sr-only">Score for {p.name} {p.tier} {p.year}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={max}
                      placeholder="Score"
                      value={r?.score ?? ""}
                      onChange={(e) => {
                        const v = e.target.value === "" ? undefined : Math.max(0, Number(e.target.value));
                        update(p.key, { score: v, done: v !== undefined ? true : r?.done ?? false });
                      }}
                      className="h-11 w-20 rounded-input border-2 border-line bg-surface px-2 text-base"
                    />
                    {max ? (
                      <span className="text-ink-soft">/ {max}</span>
                    ) : (
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="Out of"
                        aria-label="Total marks"
                        value={r?.max ?? ""}
                        onChange={(e) => update(p.key, { max: e.target.value === "" ? undefined : Number(e.target.value) })}
                        className="h-11 w-20 rounded-input border-2 border-line bg-surface px-2 text-base"
                      />
                    )}
                  </label>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4"
                  >
                    Open on {BOARDS[p.board as BoardId].short}
                    <ExternalLink className="size-4" aria-hidden="true" />
                    <span className="sr-only">(opens the official past papers page)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="text-sm text-ink-soft">
        Papers and mark schemes belong to the exam boards and open on their official websites. Search for the paper name
        and year there.
      </p>
    </div>
  );
}
