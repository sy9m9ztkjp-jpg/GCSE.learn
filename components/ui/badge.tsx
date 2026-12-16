import * as React from "react";
import { cn } from "@/lib/utils";

/** Small pill for boards, tiers and statuses. Sentence case, never all caps. */
export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "subject" | "red" | "amber" | "green" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border-2 border-line px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        tone === "neutral" && "bg-surface-2 text-ink",
        tone === "subject" && "bg-subject text-on-subject",
        tone === "red" && "bg-rag-red text-on-subject",
        tone === "amber" && "bg-rag-amber text-on-subject",
        tone === "green" && "bg-rag-green text-on-subject",
        className,
      )}
      {...props}
    />
  );
}
