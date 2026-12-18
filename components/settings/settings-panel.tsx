"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/states";
import { ThemeSwitch, FontSwitch } from "@/components/preferences";
import { SubjectPicker, BoardPicker } from "@/components/subjects/pickers";
import { SetTextPicker } from "@/components/subjects/set-text-picker";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { getStorage } from "@/lib/storage";
import { EMPTY_PROFILE, type BoardId, type Profile, type Subject, type SubjectSummary, type YearGroup, LEVELS } from "@/lib/types";
import { seriesFor } from "@/config/exams";
import { tidySchool, usernameProblem } from "@/lib/username";
import { AccountPanel } from "@/components/account/account-panel";
import { currentSession, updateProfile } from "@/lib/cloud";

export function SettingsPanel({ subjects, litBoards }: { subjects: SubjectSummary[]; litBoards: Subject["boards"] }) {
  const hydrated = useHydrated();
  const [profile, setProfile] = useProfile();
  // Edit a draft so nothing changes until "Save" is pressed.
  const [draft, setDraft] = useState<Profile | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (hydrated && !draft) setDraft(profile);
  }, [hydrated, draft, profile]);

  if (!hydrated || !draft) return <Skeleton className="h-96" />;

  const toggle = (id: string) => {
    setSaved(false);
    setDraft((d) =>
      d!.subjects.some((c) => c.id === id)
        ? { ...d!, subjects: d!.subjects.filter((c) => c.id !== id) }
        : { ...d!, subjects: [...d!.subjects, { id, board: subjects.find((s) => s.id === id)!.boards[0] }] },
    );
  };
  const choose = (id: string, board: BoardId) => {
    setSaved(false);
    setDraft((d) => ({ ...d!, subjects: d!.subjects.map((c) => (c.id === id ? { ...c, board } : c)) }));
  };
  const save = () => {
    const ordered = [...draft.subjects].sort(
      (a, b) => subjects.findIndex((s) => s.id === a.id) - subjects.findIndex((s) => s.id === b.id),
    );
    if (draft.username && usernameProblem(draft.username)) return;
    const school = draft.school ? tidySchool(draft.school) : draft.school;
    setProfile({ ...draft, school, subjects: ordered, onboarded: ordered.length > 0 });
    if (currentSession()) updateProfile({ username: draft.username, school, level: draft.level ?? "gcse" }).catch(() => {});
    setSaved(true);
  };
  const reset = () => {
    // Clears progress through the storage interface (works for any backend).
    const s = getStorage();
    ["profile", "font-pref", "cards", "quiz", "qbank", "papers", "rag", "recent", "activity", "plan-sessions", "plan-settings", "custom-exams", "custom-decks", "review-prefs"].forEach((k) =>
      s.remove(k),
    );
    delete document.documentElement.dataset.font;
    setDraft(EMPTY_PROFILE);
    setConfirmReset(false);
  };

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="look" className="flex flex-col gap-4">
        <h2 id="look" className="text-xl font-bold">Look and feel</h2>
        <Card className="flex flex-col gap-4">
          <ThemeSwitch />
          <FontSwitch />
        </Card>
      </section>

      <AccountPanel />

      <section aria-labelledby="you-h" className="flex flex-col gap-3">
        <h2 id="you-h" className="text-xl font-bold">You</h2>
        <label className="flex max-w-sm flex-col gap-2 font-bold">
          Username
          <input
            value={draft.username ?? ""}
            onChange={(e) => {
              setSaved(false);
              setDraft((d) => ({ ...d!, username: e.target.value.replace(/\s/g, "") }));
            }}
            maxLength={20}
            autoComplete="off"
            className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
          />
          {draft.username && usernameProblem(draft.username) && <span className="text-sm font-medium">{usernameProblem(draft.username)}</span>}
        </label>
        <label className="flex max-w-md flex-col gap-2 font-bold">
          School or college
          <input
            value={draft.school ?? ""}
            onChange={(e) => {
              setSaved(false);
              setDraft((d) => ({ ...d!, school: e.target.value }));
            }}
            maxLength={80}
            className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
          />
        </label>
        <p className="text-ink-soft">
          Studying for {LEVELS[draft.level ?? "gcse"]}s.{" "}
          <Link href="/onboarding" className="font-bold text-ink underline underline-offset-4">
            Switch between GCSE and A-level
          </Link>
        </p>
      </section>

      <section aria-labelledby="year-h" className="flex flex-col gap-3">
        <h2 id="year-h" className="text-xl font-bold">School year</h2>
        <label className="flex max-w-sm flex-col gap-2 font-bold">
          Year group
          <select
            value={String(draft.yearGroup ?? "")}
            onChange={(e) => {
              setSaved(false);
              const v = e.target.value;
              setDraft((d) => ({ ...d!, yearGroup: (v === "resit" ? "resit" : Number(v)) as YearGroup }));
            }}
            className="h-12 rounded-input border border-line bg-surface px-3 text-base font-medium"
          >
            <option value="" disabled>
              Choose your year
            </option>
            <option value="11">Year 11</option>
            <option value="10">Year 10</option>
            <option value="9">Year 9</option>
            <option value="12">Year 12</option>
            <option value="13">Year 13</option>
            <option value="resit">Resitting</option>
          </select>
        </label>
        {draft.yearGroup && (
          <p className="text-ink-soft">
            Your exams: {seriesFor(draft.yearGroup).name}
            {seriesFor(draft.yearGroup).estimated ? " (dates estimated until the official timetable is out)" : ""}.
          </p>
        )}
      </section>

      <section aria-labelledby="subjects-h" className="flex flex-col gap-4">
        <h2 id="subjects-h" className="text-xl font-bold">Subjects</h2>
        <SubjectPicker subjects={subjects.filter((x) => (x.level ?? "gcse") === (draft.level ?? "gcse"))} selected={draft.subjects.map((c) => c.id)} onToggle={toggle} />
      </section>

      {draft.subjects.length > 0 && (
        <section aria-labelledby="boards-h" className="flex flex-col gap-4">
          <h2 id="boards-h" className="text-xl font-bold">Exam boards</h2>
          <BoardPicker subjects={subjects} choices={draft.subjects} onChoose={choose} />
        </section>
      )}

      {(() => {
        const lit = draft.subjects.find((c) => c.id === "english-literature");
        const spec = lit && litBoards[lit.board];
        if (!spec) return null;
        return (
          <section aria-labelledby="texts-h" className="flex flex-col gap-4">
            <h2 id="texts-h" className="text-xl font-bold">English Literature texts</h2>
            <SetTextPicker
              spec={spec}
              selected={draft.texts?.["english-literature"] ?? []}
              onChange={(ids) => {
                setSaved(false);
                setDraft((d) => ({ ...d!, texts: { ...d!.texts, "english-literature": ids } }));
              }}
            />
          </section>
        );
      })()}

      <div className="sticky bottom-24 z-10 flex flex-wrap items-center gap-3 lg:bottom-6">
        <Button size="lg" onClick={save}>
          Save changes
        </Button>
        <span role="status" className="inline-flex items-center gap-1 font-semibold text-ink-soft">
          {saved && (
            <>
              <Check className="size-5 text-rag-green" aria-hidden="true" /> Saved
            </>
          )}
        </span>
      </div>

      <section aria-labelledby="exams-h" className="flex flex-col gap-3">
        <h2 id="exams-h" className="text-xl font-bold">Exam dates</h2>
        <p className="text-ink-soft">
          Your exam dates come from the summer timetable and are shown in the{" "}
          <Link href="/planner" className="font-semibold text-ink underline underline-offset-4">
            planner
          </Link>
          , where you can also add any that are missing.
        </p>
      </section>

      <section aria-labelledby="reset-h" className="flex flex-col gap-3">
        <h2 id="reset-h" className="text-xl font-bold">Start again</h2>
        <p className="text-ink-soft">
          Removes your subjects, flashcard schedules, scores, ratings and plans from this device. This can't be undone.
        </p>
        <div className="flex flex-wrap gap-3">
          {confirmReset ? (
            <>
              <Button variant="secondary" onClick={reset} className="border-rag-red text-rag-red">
                Yes, reset everything
              </Button>
              <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                Keep my progress
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => setConfirmReset(true)}>
              Reset progress
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
