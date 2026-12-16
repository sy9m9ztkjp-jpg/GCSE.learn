"use client";

import { useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { FileText, ListChecks } from "lucide-react";
import { QuestionBank } from "@/components/practice/question-bank";
import { PaperList } from "@/components/practice/paper-list";
import type { BankQuestion, PaperEntry } from "@/lib/practice-types";
import type { SubjectSummary } from "@/lib/types";

/** Question bank and past papers side by side; the tab is kept in the URL hash. */
export function PracticeTabs(props: {
  questions: BankQuestion[];
  papers: PaperEntry[];
  subjects: SubjectSummary[];
  boardLinks: Record<string, string>;
  mathsTopicTitles: Record<string, string>;
  scienceTopicTitles: Record<string, string>;
}) {
  const [tab, setTab] = useState("questions");
  useEffect(() => {
    if (window.location.hash === "#papers") setTab("papers");
  }, []);
  const change = (v: string) => {
    setTab(v);
    history.replaceState(null, "", `${window.location.search}#${v}`);
  };
  return (
    <Tabs.Root value={tab} onValueChange={change} className="flex flex-col gap-6">
      <Tabs.List aria-label="Practice" className="flex gap-1 border-b border-hair">
        {[
          ["questions", "Question bank", ListChecks],
          ["papers", "Past papers", FileText],
        ].map(([id, label, Icon]) => {
          const I = Icon as typeof ListChecks;
          return (
            <Tabs.Trigger
              key={id as string}
              value={id as string}
              className="-mb-0.5 inline-flex h-12 cursor-pointer items-center gap-2 border-b-[3px] border-transparent px-3 font-sans font-semibold text-ink-soft hover:text-ink data-[state=active]:border-ink data-[state=active]:text-ink"
            >
              <I className="size-4" aria-hidden="true" />
              {label as string}
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>
      <Tabs.Content value="questions" className="focus-visible:outline-none">
        <QuestionBank questions={props.questions} subjects={props.subjects} mathsTopicTitles={props.mathsTopicTitles} scienceTopicTitles={props.scienceTopicTitles} />
      </Tabs.Content>
      <Tabs.Content value="papers" className="focus-visible:outline-none">
        <PaperList papers={props.papers} subjects={props.subjects} boardLinks={props.boardLinks} />
      </Tabs.Content>
    </Tabs.Root>
  );
}
