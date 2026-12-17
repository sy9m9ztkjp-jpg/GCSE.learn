import { AlertTriangle, Lightbulb } from "lucide-react";
import type { Knowledge } from "@/lib/knowledge-types";

/*
 * Revision notes drawn from topic knowledge, laid out like a tidy notebook
 * page: the big idea first, then short sections, key terms as a glossary,
 * common mistakes and one exam tip.
 */
export function KnowledgeNotes({ k, heading }: { k: Knowledge; heading?: string }) {
  return (
    <article className="flex max-w-[70ch] flex-col gap-6 text-base leading-relaxed">
      {heading && <h2 className="text-2xl">{heading}</h2>}
      <p className="rounded-card border border-line bg-band-sky p-5 text-lg font-medium">{k.summary}</p>
      {k.sections.map((s) => (
        <section key={s.h} className="flex flex-col gap-2">
          <h3 className="text-xl">{s.h}</h3>
          <ul className="flex list-disc flex-col gap-1.5 pl-6 marker:text-violet">
            {s.b.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>
      ))}
      {k.terms.length > 0 && (
        <section className="flex flex-col gap-3">
          <h3 className="text-xl">Key terms</h3>
          <dl className="grid gap-2 sm:grid-cols-2">
            {k.terms.map(([t, d]) => (
              <div key={t} className="rounded-card border border-line bg-surface p-4">
                <dt className="font-bold">{t}</dt>
                <dd className="text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {k.mistakes && k.mistakes.length > 0 && (
        <section className="flex flex-col gap-2 rounded-card border border-line bg-band-lavender p-5">
          <h3 className="flex items-center gap-2 text-lg">
            <AlertTriangle className="size-5" aria-hidden="true" /> Common mistakes
          </h3>
          <ul className="flex list-disc flex-col gap-1 pl-6">
            {k.mistakes.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </section>
      )}
      {k.tip && (
        <p className="flex items-start gap-3 rounded-card border border-line bg-volt p-5 font-medium text-volt-ink">
          <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span>
            <span className="font-bold">Exam tip: </span>
            {k.tip}
          </span>
        </p>
      )}
    </article>
  );
}
