import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Chunky card. `tone="subject"` fills it with the current subject colour
 * (set via `subjectStyle()` on a parent). `interactive` adds the press effect
 * for cards that are links.
 */
export function Card({
  className,
  tone = "surface",
  interactive = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  tone?: "surface" | "muted" | "subject" | "volt" | "sky" | "lavender";
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-card border border-line p-5 sm:p-6",
        tone === "surface" && "bg-surface",
        tone === "muted" && "bg-surface-2",
        tone === "subject" && "bg-subject text-on-subject",
        tone === "volt" && "bg-volt text-volt-ink",
        tone === "sky" && "bg-band-sky",
        tone === "lavender" && "bg-band-lavender",
        interactive && "transition-[transform,background-color] duration-150 hover:-translate-y-0.5 active:scale-[0.99]",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-lg font-bold", className)} {...props} />;
}
