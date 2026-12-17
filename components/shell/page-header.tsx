import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StickerCluster, type StickerKind } from "@/components/ui/stickers";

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
  stickers = [
    ["star", "sun"],
    ["bolt", "blue"],
    ["check", "lavender"],
  ],
}: {
  title: string;
  crumbs?: Crumb[];
  description?: string;
  action?: React.ReactNode;
  /** Slush pairs every display headline with a sticker cluster. */
  stickers?: [StickerKind, "blue" | "mint" | "lavender" | "ember" | "sun" | "violet" | "white"][];
}) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      {crumbs.length > 0 && <Breadcrumbs crumbs={crumbs} />}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <h1 className="text-[clamp(2.25rem,8vw,5.5rem)] lowercase">{title}</h1>
            <StickerCluster stickers={stickers} className="hidden sm:flex" />
          </div>
          {description && <p className="max-w-2xl text-ink-soft">{description}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
