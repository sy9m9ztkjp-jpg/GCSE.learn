"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SubjectPicker, BoardPicker } from "@/components/subjects/pickers";
import { useProfile } from "@/lib/profile";
import type { BoardId, SubjectSummary } from "@/lib/types";

/*
 * Three-step setup. Layout follows 21st.dev "Multi-Step Setup Wizard"
 * (@olewandowski1, onboarding-3) and "Segmented Progress Questionnaire"
 * (@sean0205): a "Step x of y" bar on top, one card of content, Back and
 * Continue at the bottom. Restyled with our tokens.
 */
const STEPS = ["Your name", "Your subjects", "Your exam boards"] as const;

export function OnboardingFlow({ subjects }: { subjects: SubjectSummary[] }) {
  const router = useRouter();
  const [profile, setProfile] = useProfile();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(profile.name);
  const [choices, setChoices] = useState(profile.subjects);
  const [error, setError] = useState("");

  const toggle = (id: string) => {
    setError("");
    setChoices((prev) =>
      prev.some((c) => c.id === id)
        ? prev.filter((c) => c.id !== id)
        : [...prev, { id, board: subjects.find((s) => s.id === id)!.boards[0] }],
    );
  };
  const choose = (id: string, board: BoardId) =>
    setChoices((prev) => prev.map((c) => (c.id === id ? { ...c, board } : c)));

  const next = () => {
    if (step === 1 && choices.length === 0) {
      setError("Pick at least one subject to continue.");
      return;
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    // Keep subjects in catalogue order so they appear consistently everywhere.
    const ordered = [...choices].sort(
      (a, b) => subjects.findIndex((s) => s.id === a.id) - subjects.findIndex((s) => s.id === b.id),
    );
    setProfile({ name: name.trim(), subjects: ordered, onboarded: true });
    router.push("/");
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-ink-soft">
          Step {step + 1} of {STEPS.length}
        </p>
        <div
          className="grid grid-cols-3 gap-2"
          role="progressbar"
          aria-label="Setup progress"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
        >
          {STEPS.map((s, i) => (
            <span key={s} className={`h-2.5 rounded-full border border-line ${i <= step ? "bg-primary" : "bg-surface"}`} />
          ))}
        </div>
      </div>

      {step === 0 && (
        <section className="flex flex-col gap-4">
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] lowercase">Let's set up your revision.</h1>
          <p className="text-ink-soft">
            Tell us your subjects and exam boards, and everything on GCSE.Learn will match your exams. It takes about a
            minute, and you can change it later in Settings.
          </p>
          <label className="flex max-w-sm flex-col gap-2 font-semibold">
            What should we call you? <span className="font-normal text-ink-soft">(optional)</span>
            <input
              id="onboarding-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              autoComplete="given-name"
              className="h-12 rounded-input border border-line bg-surface px-4 text-base font-normal"
            />
          </label>
        </section>
      )}

      {step === 1 && (
        <section className="flex flex-col gap-4">
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] lowercase">Which subjects are you taking?</h1>
          <p className="text-ink-soft">Tick every GCSE you're studying. {choices.length} chosen.</p>
          {error && (
            <p role="alert" className="font-semibold text-rag-red">
              {error}
            </p>
          )}
          <SubjectPicker subjects={subjects} selected={choices.map((c) => c.id)} onToggle={toggle} />
        </section>
      )}

      {step === 2 && (
        <section className="flex flex-col gap-4">
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] lowercase">Which exam board for each?</h1>
          <p className="text-ink-soft">
            Not sure? Check the front of a past paper or ask your teacher. You can change this any time.
          </p>
          <BoardPicker subjects={subjects} choices={choices} onChoose={choose} />
        </section>
      )}

      <div className="sticky bottom-0 -mx-4 flex items-center justify-between gap-3 border-t border-line bg-paper px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Back
          </Button>
        ) : (
          <span />
        )}
        <Button size="lg" onClick={next}>
          {step === STEPS.length - 1 ? "Start revising" : "Continue"} <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
