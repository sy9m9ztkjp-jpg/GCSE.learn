"use client";

import { useEffect, useMemo, useState } from "react";
import { ListChecks } from "lucide-react";
import { ChipGroup } from "@/components/ui/chips";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { QuestionCard } from "@/components/practice/question-card";
import { useProfile } from "@/lib/profile";
import { PmtLinks } from "@/components/subjects/pmt-links";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import type { BankQuestion, QuestionResult } from "@/lib/practice-types";
import type { SubjectSummary } from "@/lib/types";
import { generateMathsBank } from "@/lib/generators/maths";
import { generateScienceBank } from "@/lib/generators/science";
import { Button } from "@/components/ui/button";

type Status = "all" | "new" | "retry" | "done";

/** Topic-by-topic exam-style questions with filters, like a printed question bank. */
const PAGE = 15;

export function QuestionBank({
  questions: written,
  subjects,
  mathsTopicTitles,
  scienceTopicTitles,
}: {
  questions: BankQuestion[];
  subjects: SubjectSummary[];
  mathsTopicTitles: Record<string, string>;
  scienceTopicTitles: Record<string, string>;
}) {
  // Hand-written questions plus generated maths and science calculations.
  const questions = useMemo(
    () => [...written, ...generateMathsBank(mathsTopicTitles), ...generateScienceBank(scienceTopicTitles)],
    [written, mathsTopicTitles, scienceTopicTitles],
  );
  const [visible, setVisible] = useState(PAGE);
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [results] = useStored<Record<string, QuestionResult>>("qbank", {});

  const withQuestions = subjects.filter((s) => questions.some((q) => q.subject === s.id));
  const [subject, setSubject] = useState<string>("");
  const [topic, setTopic] = useState("all");
  const [tier, setTier] = useState<"all" | "foundation" | "higher">("all");
  const [status, setStatus] = useState<Status>("all");

  // Start on ?subject=… if given, else the student's first subject that has questions.
  useEffect(() => {
    if (!hydrated || subject) return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("subject");
    if (params.get("topic")) setTopic(params.get("topic")!);
    const mine = profile.subjects.map((s) => s.id).find((id) => withQuestions.some((s) => s.id === id));
    setSubject(fromUrl && withQuestions.some((s) => s.id === fromUrl) ? fromUrl : mine ?? withQuestions[0]?.id ?? "");
  }, [hydrated, subject, profile.subjects, withQuestions]);

  const inSubject = useMemo(() => questions.filter((q) => q.subject === subject), [questions, subject]);
  const topics = useMemo(() => [...new Map(inSubject.map((q) => [q.topic, q.topicTitle])).entries()], [inSubject]);

  const statusOf = (q: BankQuestion): Status => {
    const r = results[q.id];
    if (!r) return "new";
    return r.score / r.max >= 0.8 ? "done" : "retry";
  };
  const shown = inSubject.filter(
    (q) =>
      (topic === "all" || q.topic === topic) &&
      (tier === "all" || q.tier === "both" || q.tier === tier) &&
      (status === "all" || statusOf(q) === status),
  );

  // Start from the first page whenever a filter changes.
  useEffect(() => setVisible(PAGE), [subject, topic, tier, status]);

  if (!hydrated || !subject) return <Skeleton className="h-96" />;
  if (withQuestions.length === 0)
    return <EmptyState icon={<ListChecks />} title="No questions yet" body="Questions are being added topic by topic." />;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5">
        <ChipGroup
          label="Subject"
          value={subject}
          onChange={(v) => {
            setSubject(v);
            setTopic("all");
          }}
          options={withQuestions.map((s) => ({ value: s.id, label: s.name, count: questions.filter((q) => q.subject === s.id).length }))}
        />
        <label className="flex max-w-md flex-col gap-2 text-sm font-semibold text-ink-soft">
          Topic
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="h-11 rounded-input border border-line bg-surface px-3 text-base font-normal text-ink"
          >
            <option value="all">All topics ({inSubject.length})</option>
            {topics.map(([id, title]) => (
              <option key={id} value={id}>
                {title} ({inSubject.filter((q) => q.topic === id).length})
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap gap-x-8 gap-y-5">
          <ChipGroup
            label="Tier"
            value={tier}
            onChange={setTier}
            options={[
              { value: "all", label: "Both" },
              { value: "foundation", label: "Foundation" },
              { value: "higher", label: "Higher" },
            ]}
          />
          <ChipGroup
            label="Show"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "All" },
              { value: "new", label: "Not tried" },
              { value: "retry", label: "Need another go" },
              { value: "done", label: "Nailed" },
            ]}
          />
        </div>
      </div>

      <p role="status" className="font-semibold">
        {shown.length} question{shown.length === 1 ? "" : "s"}
      </p>
      {shown.length === 0 ? (
        <EmptyState
          icon={<ListChecks />}
          title="Nothing matches these filters"
          body="Try another topic, or set Show to All."
        />
      ) : (
        <ol className="flex flex-col gap-5">
          {shown.slice(0, visible).map((q, i) => (
            <li key={q.id}>
              <QuestionCard q={q} number={i + 1} showTopic={topic === "all"} />
            </li>
          ))}
        </ol>
      )}
      {shown.length > visible && (
        <Button variant="secondary" className="self-center" onClick={() => setVisible((v) => v + PAGE)}>
          Show {Math.min(PAGE, shown.length - visible)} more of {shown.length - visible}
        </Button>
      )}
      <PmtLinks subject={subject} board={profile.subjects.find((s) => s.id === subject)?.board ?? "aqa"} compact />
      <p className="text-sm text-ink-soft">
        These are original exam-style questions written for GCSE.Learn. Maths and science calculations are generated with fresh numbers, and
        every answer and mark scheme is worked out by the computer. For real exam questions, use the past papers tab.
      </p>
    </div>
  );
}
