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
import { Button } from "@/components/ui/button";

type Status = "all" | "new" | "retry" | "done";

/** Topic-by-topic exam-style questions with filters, like a printed question bank. */
const PAGE = 15;

export function QuestionBank({ subjects, counts }: { subjects: SubjectSummary[]; counts: Record<string, number> }) {
  // Each subject's questions load on demand from /bank/<subject> (static JSON).
  const [loaded, setLoaded] = useState<Record<string, BankQuestion[]>>({});
  const [loadError, setLoadError] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [results] = useStored<Record<string, QuestionResult>>("qbank", {});

  const withQuestions = subjects.filter((s) => (counts[s.id] ?? 0) > 0);
  const [subject, setSubject] = useState<string>("");
  const [topic, setTopic] = useState("all");
  const [tier, setTier] = useState<"all" | "foundation" | "higher">("all");
  const [status, setStatus] = useState<Status>("all");
  const [level, setLevel] = useState<"all" | "1" | "2" | "3">("all");

  // Start on ?subject=… if given, else the student's first subject that has questions.
  useEffect(() => {
    if (!hydrated || subject) return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("subject");
    if (params.get("topic")) setTopic(params.get("topic")!);
    const mine = profile.subjects.map((s) => s.id).find((id) => withQuestions.some((s) => s.id === id));
    setSubject(fromUrl && withQuestions.some((s) => s.id === fromUrl) ? fromUrl : mine ?? withQuestions[0]?.id ?? "");
  }, [hydrated, subject, profile.subjects, withQuestions]);

  useEffect(() => {
    if (!subject || loaded[subject]) return;
    let live = true;
    setLoadError(false);
    fetch(`/bank/${subject}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((qs: BankQuestion[]) => live && setLoaded((l) => ({ ...l, [subject]: qs })))
      .catch(() => live && setLoadError(true));
    return () => {
      live = false;
    };
  }, [subject, loaded]);
  const inSubject = useMemo(() => loaded[subject] ?? [], [loaded, subject]);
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
      (status === "all" || statusOf(q) === status) &&
      (level === "all" || String(q.difficulty) === level),
  );

  // Start from the first page whenever a filter changes.
  useEffect(() => setVisible(PAGE), [subject, topic, tier, status, level]);

  if (!hydrated || !subject) return <Skeleton className="h-96" />;
  if (loadError)
    return <EmptyState icon={<ListChecks />} title="Couldn't load questions" body="Check your connection and refresh the page." />;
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
          options={withQuestions.map((s) => ({ value: s.id, label: s.name, count: counts[s.id] }))}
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
            label="Difficulty"
            value={level}
            onChange={setLevel}
            options={[
              { value: "all", label: "All" },
              { value: "1", label: "Warm-up", count: inSubject.filter((q) => q.difficulty === 1 && (topic === "all" || q.topic === topic)).length },
              { value: "2", label: "Exam standard", count: inSubject.filter((q) => q.difficulty === 2 && (topic === "all" || q.topic === topic)).length },
              { value: "3", label: "Challenge", count: inSubject.filter((q) => q.difficulty === 3 && (topic === "all" || q.topic === topic)).length },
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
      {!loaded[subject] ? (
        <Skeleton className="h-96" />
      ) : shown.length === 0 ? (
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
        These are original exam-style questions written for GCSE.Learn in the style of each board's papers. Maths and science calculations
        are generated with fresh numbers and checked by the computer. For the boards' real past papers, use the past papers tab.
      </p>
    </div>
  );
}
