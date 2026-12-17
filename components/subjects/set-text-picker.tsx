"use client";

import { Check } from "lucide-react";
import { TEXT_GROUPS, type BoardSpec } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Lets a student tick the set texts their school teaches. The lists come
 * from the board's specification (content/subjects/english-literature).
 */
export function SetTextPicker({ spec, selected, onChange }: { spec: BoardSpec; selected: string[]; onChange: (ids: string[]) => void }) {
  const all = spec.papers.flatMap((p) => p.topics);
  const toggle = (id: string) => onChange(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  if (!all.some((t) => t.group)) return null;
  return (
    <div className="flex flex-col gap-5">
      {TEXT_GROUPS.map((g) => {
        const texts = all.filter((t) => t.group === g.id);
        if (!texts.length) return null;
        return (
          <fieldset key={g.id} className="flex flex-col gap-2">
            <legend className="mb-2 font-bold">
              {g.label}
              <span className="block text-sm font-medium text-ink-soft">{g.hint}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {texts.map((t) => {
                const on = selected.includes(t.id);
                return (
                  <label
                    key={t.id}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-bold transition-colors",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                      on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2",
                    )}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(t.id)} />
                    {on && <Check className="size-4" aria-hidden="true" />}
                    {t.title}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      <p className="text-sm text-ink-soft">Unseen poetry is always included. Leave everything unticked to see every text.</p>
    </div>
  );
}
