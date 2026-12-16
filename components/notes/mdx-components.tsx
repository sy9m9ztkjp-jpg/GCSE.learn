import * as React from "react";
import { TriangleAlert, Target } from "lucide-react";
import { slugify } from "@/lib/slug";

/*
 * How notes are rendered. Each callout looks different because it means
 * something different (Frontend Design: structure is information):
 *  - Key terms: a definition list, scannable at a glance.
 *  - Worked example: numbered steps, because the order matters.
 *  - Common mistake: outlined in red with a warning icon.
 *  - Exam tip: filled with volt, the one celebratory colour.
 */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

export function KeyTerms({ children }: { children: React.ReactNode }) {
  return (
    <section aria-label="Key terms" className="my-6 rounded-card border-2 border-line bg-surface p-5">
      <h3 className="mb-3 text-base font-bold">Key terms</h3>
      <dl className="flex flex-col divide-y-2 divide-hair">{children}</dl>
    </section>
  );
}

export function Term({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="font-display font-bold">{name}</dt>
      <dd className="text-ink-soft">{children}</dd>
    </div>
  );
}

export function WorkedExample({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={`Worked example: ${title}`} className="my-6 rounded-card border-2 border-line bg-surface-2 p-5">
      <p className="mb-4 text-sm font-semibold text-ink-soft">Worked example</p>
      <h3 className="mb-4 text-lg font-bold">{title}</h3>
      <ol className="flex flex-col gap-3 [counter-reset:step]">{children}</ol>
    </section>
  );
}

export function Step({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-11 [counter-increment:step] before:absolute before:left-0 before:top-0 before:grid before:size-7 before:place-items-center before:rounded-full before:border-2 before:border-line before:bg-subject before:text-sm before:font-bold before:text-on-subject before:content-[counter(step)]">
      {children}
    </li>
  );
}

export function CommonMistake({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-6 flex gap-3 rounded-card border-2 border-rag-red bg-surface p-5">
      <TriangleAlert className="mt-0.5 size-6 shrink-0 text-rag-red" aria-hidden="true" />
      <div>
        <p className="mb-1 font-display font-bold">Common mistake</p>
        <div className="[&>p]:m-0">{children}</div>
      </div>
    </aside>
  );
}

export function ExamTip({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-6 flex gap-3 rounded-card border-2 border-line bg-volt p-5 text-volt-ink shadow-press-sm">
      <Target className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
      <div>
        <p className="mb-1 font-display font-bold">Exam tip</p>
        <div className="[&>p]:m-0">{children}</div>
      </div>
    </aside>
  );
}

export const mdxComponents = {
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h2 id={slugify(textOf(children))} className="mt-12 mb-4 scroll-mt-24 text-xl font-bold first:mt-0">
      {children}
    </h2>
  ),
  h3: (p: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className="mt-8 mb-3 text-lg font-bold" {...p} />,
  p: (p: React.HTMLAttributes<HTMLParagraphElement>) => <p className="my-4" {...p} />,
  ul: (p: React.HTMLAttributes<HTMLUListElement>) => <ul className="my-4 flex list-disc flex-col gap-2 pl-6 marker:text-ink-soft" {...p} />,
  ol: (p: React.OlHTMLAttributes<HTMLOListElement>) => <ol className="my-4 flex list-decimal flex-col gap-2 pl-6 marker:font-bold" {...p} />,
  strong: (p: React.HTMLAttributes<HTMLElement>) => <strong className="font-bold text-ink" {...p} />,
  table: (p: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 overflow-x-auto rounded-card border-2 border-line">
      <table className="w-full border-collapse text-left [&_td]:border-t-2 [&_td]:border-hair [&_td]:px-4 [&_td]:py-3 [&_th]:bg-surface-2 [&_th]:px-4 [&_th]:py-3 [&_th]:font-display" {...p} />
    </div>
  ),
  KeyTerms,
  Term,
  WorkedExample,
  Step,
  CommonMistake,
  ExamTip,
};
