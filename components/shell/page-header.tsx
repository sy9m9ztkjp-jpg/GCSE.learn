import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb trail. Every page uses this, so the trail always looks the same. */
export function Breadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1 text-sm">
        {crumbs.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {c.href ? (
              <Link href={c.href} className="rounded opacity-80 underline-offset-4 hover:underline hover:opacity-100">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold">
                {c.label}
              </span>
            )}
            {i < crumbs.length - 1 && <ChevronRight className="size-4 opacity-60" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Breadcrumbs + page title, the same on every page. */
export function PageHeader({
  title,
  crumbs = [],
  description,
  action,
}: {
  title: string;
  crumbs?: Crumb[];
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      {crumbs.length > 0 && <Breadcrumbs crumbs={crumbs} />}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
          {description && <p className="max-w-2xl text-ink-soft">{description}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
