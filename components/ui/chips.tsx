"use client";

import { cn } from "@/lib/utils";

/*
 * Single-select filter chips with optional counts. Pattern from 21st.dev
 * "Role Filter Chips" (@cnippet-dev, v-toggle-10) and "Chip Group"
 * (@kuratlielia): chips wrap onto new lines instead of scrolling sideways
 * (UI/UX Pro Max: chip collection reflow), and each is a real radio.
 */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold text-ink-soft">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <label
              key={o.value}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 text-sm font-semibold transition-colors",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                on ? "border-line bg-ink text-paper" : "border-hair bg-surface hover:border-line",
              )}
            >
              <input type="radio" className="sr-only" name={label} checked={on} onChange={() => onChange(o.value)} />
              {o.label}
              {o.count !== undefined && (
                <span className={cn("rounded-full px-1.5 text-xs", on ? "bg-paper/20" : "bg-surface-2 text-ink-soft")}>{o.count}</span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
