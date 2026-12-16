"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/notes-types";
import { cn } from "@/lib/utils";

/*
 * "On this page" with scroll-spy. Structure from 21st.dev "Table of Contents"
 * (@mohammadshehadeh): a vertical rail where a marker shows the section in
 * view. On phones it collapses into a disclosure above the notes.
 */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  const list = (
    <ol className="flex flex-col border-l-2 border-hair">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? "location" : undefined}
            className={cn(
              "-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm transition-colors",
              active === h.id ? "border-ink font-semibold text-ink" : "border-transparent text-ink-soft hover:text-ink",
            )}
          >
            {h.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="rounded-card border-2 border-line bg-surface p-4 lg:hidden">
        <summary className="cursor-pointer font-display font-bold">On this page</summary>
        <div className="mt-3">{list}</div>
      </details>
      <nav aria-label="On this page" className="sticky top-10 hidden flex-col gap-3 lg:flex">
        <p className="font-display text-sm font-bold">On this page</p>
        {list}
      </nav>
    </>
  );
}
