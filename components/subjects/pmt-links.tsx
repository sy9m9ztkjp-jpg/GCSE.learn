import { ExternalLink } from "lucide-react";
import { pmtFor, PMT_MATHS_AREAS, PMT_REVISION } from "@/config/pmt";
import type { BoardId } from "@/lib/types";

/**
 * "More practice" links to Physics & Maths Tutor for this subject, board and
 * (for maths) content area. Opens their site; nothing is copied.
 */
export function PmtLinks({ subject, board, area, compact = false }: { subject: string; board: BoardId; area?: string; compact?: boolean }) {
  const { revision, papers, combined } = pmtFor(subject, board);
  const sci = combined
    ? (["biology", "chemistry", "physics"] as const).map((s) => [s, PMT_REVISION[s]?.[board]] as const).filter(([, u]) => u)
    : [];
  const links: [string, string][] = [];
  if (subject === "maths" && area && PMT_MATHS_AREAS[area]) links.push(["Notes and worksheets for this area", PMT_MATHS_AREAS[area]]);
  if (revision && !combined) links.push([subject === "maths" ? "Questions by topic" : "Notes and questions by topic", revision]);
  sci.forEach(([s, u]) => links.push([`${s[0].toUpperCase()}${s.slice(1)} notes and questions`, u!]));
  if (papers && !combined) links.push(["Past papers", papers]);
  if (!links.length) return null;
  return (
    <aside aria-label="More practice on Physics & Maths Tutor" className="flex flex-col gap-3 rounded-card border border-line bg-band-lavender p-5">
      <p className="font-bold">{compact ? "More on Physics & Maths Tutor" : "Thousands more questions on Physics & Maths Tutor"}</p>
      {!compact && <p className="text-sm text-ink-soft">Free topic questions from real past papers, with mark schemes. Opens their site.</p>}
      <ul className="flex flex-wrap gap-2">
        {links.map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-bold hover:bg-surface-2"
            >
              {label}
              <ExternalLink className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens physicsandmathstutor.com)</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
