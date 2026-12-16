import * as React from "react";
import { cn } from "@/lib/utils";

/** Grey placeholder block with a fixed size, so loading never shifts layout. */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-card bg-surface-2", className)} {...props} />;
}

/** An empty view is an invitation to act: say what to do next. */
export function EmptyState({
  icon,
  title,
  body,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  body?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border-2 border-dashed border-hair px-6 py-10 text-center",
        className,
      )}
    >
      {icon && <div className="text-ink-soft [&_svg]:size-10">{icon}</div>}
      <h3 className="text-lg font-bold">{title}</h3>
      {body && <p className="max-w-md text-ink-soft">{body}</p>}
      {action}
    </div>
  );
}

/** Errors say what went wrong and how to fix it. No apologies, no vagueness. */
export function ErrorState({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-card border-2 border-rag-red bg-surface p-6">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-ink-soft">{body}</p>
      {action}
    </div>
  );
}
