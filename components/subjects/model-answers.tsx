"use client";

import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MODEL_ANSWERS, MODEL_ANSWER_PAGES, type ModelAnswerPack } from "@/config/model-answers";
import { BOARDS, type BoardId } from "@/lib/types";

/**
 * "Model answers" tab for English Literature: real, examiner-marked student
 * answers published by each board. Packs for the student's own texts come first.
 */
export function ModelAnswers({ board, myTexts, textTitle }: { board: BoardId; myTexts: string[]; textTitle: (id: string) => string }) {
  const packs = MODEL_ANSWERS.filter((p) => p.board === board);
  const scripts = packs.filter((p) => p.kind === "marked-scripts");
  const mine = myTexts.length ? scripts.filter((p) => p.texts.some((t) => myTexts.includes(t))) : [];
  const rest = scripts.filter((p) => !mine.includes(p));
  const reports = packs.filter((p) => p.kind === "examiner-report");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-3xl flex-col gap-2 rounded-card border border-line bg-band-sky p-5">
        <p className="font-bold">Real answers, marked by {BOARDS[board].name} examiners</p>
        <p className="text-ink-soft">
          Every pack here is published by the exam board: genuine student essays with the mark they got and the examiner's comments. None of
          it is written by AI. Boards mark by level, not grade, so for grade 9 writing read the answers in the top level and the comments on
          why they got there.
        </p>
      </div>

      {board === "aqa" && (
        <p className="max-w-3xl rounded-card border border-line bg-surface p-5">
          AQA shares its full marked scripts with teachers through training and Exampro rather than publicly, so ask your English teacher for
          them. The examiners' reports below are public and describe exactly what the best answers did.
        </p>
      )}

      {mine.length > 0 && <PackList title="For your texts" packs={mine} myTexts={myTexts} textTitle={textTitle} />}
      {rest.length > 0 && <PackList title={mine.length ? "Other texts" : "Marked answers"} packs={rest} myTexts={myTexts} textTitle={textTitle} />}
      {reports.length > 0 && <PackList title="Examiners' reports" packs={reports} myTexts={myTexts} textTitle={textTitle} />}

      {MODEL_ANSWER_PAGES[board] && (
        <a
          href={MODEL_ANSWER_PAGES[board]}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 self-start font-bold underline underline-offset-4"
        >
          More from {BOARDS[board].name} <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens the board's website)</span>
        </a>
      )}
      <p className="text-sm text-ink-soft">
        These documents belong to the exam boards and open on their websites. If a link has moved, use the link above to find the latest
        version.
      </p>
    </div>
  );
}

function PackList({
  title,
  packs,
  myTexts,
  textTitle,
}: {
  title: string;
  packs: ModelAnswerPack[];
  myTexts: string[];
  textTitle: (id: string) => string;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="overflow-hidden rounded-card border border-line bg-surface">
        {packs.map((p) => (
          <li key={p.url} className="border-t border-hair first:border-t-0">
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-start gap-4 px-4 py-4 transition-colors hover:bg-surface-2 sm:px-5"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-bold">{p.title}</span>
                <span className="text-sm text-ink-soft">
                  {p.series}
                  {p.texts.length > 0 && `. Covers ${p.texts.map(textTitle).join(", ")}`}
                </span>
                {p.note && <span className="text-sm text-ink-soft">{p.note}</span>}
                {p.texts.some((t) => myTexts.includes(t)) && (
                  <span className="mt-1">
                    <Badge tone="green">Your text</Badge>
                  </span>
                )}
              </span>
              <ExternalLink className="mt-1 size-5 shrink-0" aria-hidden="true" />
              <span className="sr-only">(PDF, opens the exam board's website)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
