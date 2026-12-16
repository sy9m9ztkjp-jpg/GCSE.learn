"use client";

import { useRag, type Rag } from "@/lib/progress";
import { useHydrated } from "@/lib/use-hydrated";
import { logActivity } from "@/lib/activity";
import { cn } from "@/lib/utils";

const OPTIONS: { v: Rag; label: string; on: string }[] = [
  { v: "red", label: "Not yet", on: "bg-rag-red text-on-subject" },
  { v: "amber", label: "Getting there", on: "bg-rag-amber text-on-subject" },
  { v: "green", label: "Got it", on: "bg-rag-green text-on-subject" },
];

/**
 * Red / amber / green confidence rating for a topic. A real radio group, so
 * it works with the keyboard and screen readers; the label is always shown,
 * so colour is never the only cue (UI/UX Pro Max).
 */
export function RagRater({ topicKey, label, compact = false }: { topicKey: string; label: string; compact?: boolean }) {
  const hydrated = useHydrated();
  const [rag, setRag] = useRag();
  const value = hydrated ? rag[topicKey] : undefined;
  const choose = (v: Rag) => {
    setRag((r) => ({ ...r, [topicKey]: v }));
    logActivity();
  };
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={compact ? "sr-only" : "mb-2 text-sm font-bold"}>{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {OPTIONS.map((o) => {
          const on = value === o.v;
          return (
            <label
              key={o.v}
              className={cn(
                "inline-flex cursor-pointer items-center rounded-full border border-line font-bold",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                compact ? "h-9 px-3 text-xs" : "h-11 px-4 text-sm",
                on ? o.on : "bg-surface hover:bg-surface-2",
              )}
            >
              <input type="radio" className="sr-only" name={`rag-${topicKey}`} checked={on} onChange={() => choose(o.v)} />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
