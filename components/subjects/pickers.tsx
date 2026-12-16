"use client";

import { Check } from "lucide-react";
import { SubjectIcon } from "@/lib/icons";
import { BOARDS, type BoardId, type SubjectSummary } from "@/lib/types";
import { cn, subjectStyle } from "@/lib/utils";

const GROUPS: { id: SubjectSummary["group"]; label: string }[] = [
  { id: "core", label: "Core" },
  { id: "science", label: "Sciences" },
  { id: "humanities", label: "Humanities" },
  { id: "languages", label: "Languages" },
  { id: "social", label: "Business and social sciences" },
  { id: "technical", label: "Technical" },
  { id: "creative", label: "Creative and PE" },
];

/**
 * Grid of subject tiles to tick. Each tile is a real checkbox (keyboard and
 * screen-reader friendly) styled as a chunky card in the subject's colour.
 */
export function SubjectPicker({
  subjects,
  selected,
  onToggle,
}: {
  subjects: SubjectSummary[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      {GROUPS.map((g) => {
        const list = subjects.filter((s) => s.group === g.id);
        if (!list.length) return null;
        return (
          <fieldset key={g.id} className="flex flex-col gap-3">
            <legend className="mb-3 font-display text-base font-bold text-ink-soft">{g.label}</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((s) => {
                const on = selected.includes(s.id);
                return (
                  <label
                    key={s.id}
                    style={subjectStyle(s.id)}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-3 rounded-card border-2 border-line px-4 py-3 font-semibold transition-[transform,box-shadow,background-color] duration-150",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                      on ? "bg-subject text-on-subject shadow-press-sm" : "bg-surface hover:bg-surface-2",
                    )}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => onToggle(s.id)} />
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full border-2 border-line",
                        on ? "bg-surface text-ink" : "bg-subject text-on-subject",
                      )}
                    >
                      <SubjectIcon name={s.icon} className="size-5" />
                    </span>
                    <span className="flex-1">{s.name}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-6 place-items-center rounded-md border-2 border-line",
                        on ? "bg-ink text-paper" : "bg-surface",
                      )}
                    >
                      {on && <Check className="size-4" strokeWidth={3} />}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}

/** One row per chosen subject with a radio group for its exam board. */
export function BoardPicker({
  subjects,
  choices,
  onChoose,
}: {
  subjects: SubjectSummary[];
  choices: { id: string; board: BoardId }[];
  onChoose: (id: string, board: BoardId) => void;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {choices.map((c) => {
        const s = subjects.find((x) => x.id === c.id);
        if (!s) return null;
        return (
          <li key={c.id} style={subjectStyle(s.id)} className="rounded-card border-2 border-line bg-surface p-4 shadow-press-sm">
            <fieldset className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <legend className="sr-only">Exam board for {s.name}</legend>
              <span aria-hidden="true" className="flex items-center gap-3 font-display font-bold">
                <span className="grid size-9 place-items-center rounded-full border-2 border-line bg-subject text-on-subject">
                  <SubjectIcon name={s.icon} className="size-5" />
                </span>
                {s.name}
              </span>
              <div className="flex flex-wrap gap-2">
                {s.boards.map((b) => {
                  const on = c.board === b;
                  return (
                    <label
                      key={b}
                      className={cn(
                        "inline-flex h-11 cursor-pointer items-center rounded-full border-2 border-line px-4 text-sm font-semibold",
                        "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                        on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2",
                      )}
                    >
                      <input
                        type="radio"
                        className="sr-only"
                        name={`board-${s.id}`}
                        value={b}
                        checked={on}
                        onChange={() => onChoose(s.id, b)}
                      />
                      {BOARDS[b].short}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        );
      })}
    </ul>
  );
}
