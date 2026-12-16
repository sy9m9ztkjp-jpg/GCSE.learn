"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, Type } from "lucide-react";
import { useStored } from "@/lib/use-stored";
import { cn } from "@/lib/utils";

/** Segmented control for light / dark / system. */
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const options = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "Match device", icon: Monitor },
  ] as const;
  return (
    <div role="radiogroup" aria-label="Colour theme" className="inline-flex flex-wrap gap-2">
      {options.map(({ id, label, icon: Icon }) => {
        const on = mounted && theme === id;
        return (
          <button
            key={id}
            role="radio"
            aria-checked={on}
            onClick={() => setTheme(id)}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-full border-2 border-line px-4 text-sm font-semibold cursor-pointer",
              on ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-surface-2",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

/** Switch between the default body font and the dyslexia-friendly one. */
export function FontSwitch() {
  const [pref, setPref] = useStored<"default" | "dyslexic">("font-pref", "default");
  useEffect(() => {
    if (pref === "dyslexic") document.documentElement.dataset.font = "dyslexic";
    else delete document.documentElement.dataset.font;
  }, [pref]);
  const on = pref === "dyslexic";
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => setPref(on ? "default" : "dyslexic")}
      className="inline-flex h-11 items-center gap-3 rounded-full border-2 border-line bg-surface px-4 text-sm font-semibold cursor-pointer hover:bg-surface-2"
    >
      <Type className="size-4" aria-hidden="true" />
      Dyslexia-friendly font
      <span
        aria-hidden="true"
        className={cn(
          "relative h-6 w-10 rounded-full border-2 border-line transition-colors",
          on ? "bg-rag-green" : "bg-surface-2",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-ink transition-transform",
            on ? "translate-x-[18px]" : "translate-x-0.5",
          )}
        />
      </span>
    </button>
  );
}
