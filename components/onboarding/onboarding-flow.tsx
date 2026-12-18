"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StickerCluster } from "@/components/ui/stickers";
import { SubjectPicker, BoardPicker } from "@/components/subjects/pickers";
import { SetTextPicker } from "@/components/subjects/set-text-picker";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { seriesFor } from "@/config/exams";
import { TIERED, LEVELS, type Level, type BoardId, type Subject, type SubjectSummary, type TierChoice, type YearGroup } from "@/lib/types";
import { cn } from "@/lib/utils";
import { tidySchool, usernameProblem } from "@/lib/username";
import { cloudEnabled, currentSession, knownSchools, signUp, usernameAvailable } from "@/lib/cloud";
import { SignInForm } from "@/components/account/sign-in-form";

/*
 * One-off setup every student completes before using the site: school year
 * (so we know which summer their exams are), subjects, exam boards and
 * tiers. Layout follows 21st.dev "Multi-Step Setup Wizard" (@olewandowski1)
 * and "Segmented Progress Questionnaire" (@sean0205).
 */
const BASE_STEPS = ["About you", "Your subjects", "Boards and tiers"];
const YEARS: Record<Level, { v: YearGroup; label: string; sub: string }[]> = {
  gcse: [
    { v: 11, label: "Year 11", sub: "Exams this summer" },
    { v: 10, label: "Year 10", sub: "Exams next summer" },
    { v: 9, label: "Year 9", sub: "Getting a head start" },
    { v: "resit", label: "Resitting", sub: "Retaking a GCSE" },
  ],
  alevel: [
    { v: 13, label: "Year 13", sub: "A-levels this summer" },
    { v: 12, label: "Year 12", sub: "A-levels next summer" },
    { v: "resit", label: "Resitting", sub: "Retaking an A-level" },
  ],
};

export function OnboardingFlow({ subjects, litBoards }: { subjects: SubjectSummary[]; litBoards: Subject["boards"] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const [profile, setProfile] = useProfile();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [level, setLevel] = useState<Level>("gcse");
  const [username, setUsername] = useState("");
  const [school, setSchool] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [suggest, setSuggest] = useState<string[]>([]);
  const needsAccount = cloudEnabled() && hydrated && !currentSession();
  const [year, setYear] = useState<YearGroup | undefined>();
  const [choices, setChoices] = useState<{ id: string; board: BoardId }[]>([]);
  const [tiers, setTiers] = useState<Record<string, TierChoice>>({});
  const [texts, setTexts] = useState<string[]>([]);
  const [error, setError] = useState("");

  // Returning students who are missing an answer start with what they already gave.
  useEffect(() => {
    if (!hydrated) return;
    setName(profile.name);
    setLevel(profile.level ?? "gcse");
    setUsername(profile.username ?? "");
    setSchool(profile.school ?? "");
    setYear(profile.yearGroup);
    setChoices(profile.subjects);
    setTiers(profile.tiers ?? {});
    setTexts(profile.texts?.["english-literature"] ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const lit = choices.find((c) => c.id === "english-literature");
  const litSpec = lit && level === "gcse" ? litBoards[lit.board] : undefined;
  const STEPS = litSpec?.papers.some((p) => p.topics.some((t) => t.group)) ? [...BASE_STEPS, "Your set texts"] : BASE_STEPS;

  const toggle = (id: string) => {
    setError("");
    setChoices((prev) =>
      prev.some((c) => c.id === id) ? prev.filter((c) => c.id !== id) : [...prev, { id, board: subjects.find((s) => s.id === id)!.boards[0] }],
    );
  };
  const choose = (id: string, board: BoardId) => setChoices((prev) => prev.map((c) => (c.id === id ? { ...c, board } : c)));

  // Suggest schools other students have already typed, so spellings match.
  useEffect(() => {
    if (!cloudEnabled() || school.trim().length < 3) return setSuggest([]);
    const t = setTimeout(() => knownSchools(school.trim()).then((r) => setSuggest(r.map((x) => x.school))).catch(() => {}), 300);
    return () => clearTimeout(t);
  }, [school]);

  const next = async (skipTexts = false) => {
    if (step === 0) {
      if (!year) return setError("Choose your school year to continue.");
      const u = usernameProblem(username);
      if (u) return setError(u);
      if (school.trim().length < 3) return setError("Type the name of your school or college.");
      if (needsAccount) {
        if (password.length < 8) return setError("Choose a password with at least 8 characters.");
        try {
          if (!(await usernameAvailable(username.trim()))) return setError("That username is taken. Try another.");
        } catch {
          return setError("Couldn't check your username. Check your connection and try again.");
        }
      }
    }
    if (step === 1 && choices.length === 0) return setError("Pick at least one subject to continue.");
    if (step === 3 && texts.length === 0 && !skipTexts) return setError("Tick the texts you study, or choose “I don't know yet”.");
    setError("");
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    const ordered = [...choices].sort((a, b) => subjects.findIndex((s) => s.id === a.id) - subjects.findIndex((s) => s.id === b.id));
    if (needsAccount) {
      setBusy(true);
      try {
        await signUp(username.trim(), password, { school: tidySchool(school), level });
      } catch (e) {
        setBusy(false);
        return setError((e as Error).message);
      }
      setBusy(false);
    }
    const litBoard = ordered.find((c) => c.id === "english-literature")?.board;
    // Keep only texts that exist on the chosen board.
    const valid = litBoard && !skipTexts ? texts.filter((t) => litBoards[litBoard]?.papers.some((p) => p.topics.some((x) => x.id === t))) : [];
    setProfile({
      name: name.trim(),
      username: username.trim(),
      school: tidySchool(school),
      level,
      yearGroup: year,
      subjects: ordered,
      tiers,
      texts: { ...profile.texts, "english-literature": valid },
      onboarded: true,
    });
    router.push("/");
  };

  const tiered = level === "gcse" ? choices.filter((c) => TIERED.includes(c.id)) : [];
  const series = year ? seriesFor(year) : null;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold">
          Step {step + 1} of {STEPS.length}: {STEPS[step]}
        </p>
        <div className={cn("grid gap-2", STEPS.length === 4 ? "grid-cols-4" : "grid-cols-3")} role="progressbar" aria-label="Setup progress" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
          {STEPS.map((s, i) => (
            <span key={s} className={cn("h-3 rounded-full border border-line", i <= step ? "bg-ink" : "bg-surface")} />
          ))}
        </div>
      </div>

      {step === 0 && (
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
            <h1 className="text-[clamp(2.5rem,9vw,6rem)] lowercase">let's set you up.</h1>
            <StickerCluster stickers={[["star", "sun"], ["pencil", "violet"], ["book", "lavender"]]} />
          </div>
          <p className="max-w-xl text-lg">A few quick questions, once. Then everything on Dot.Learn matches your exams.</p>
          {cloudEnabled() && hydrated && !currentSession() && (
            <div className="flex flex-col gap-3 rounded-card border border-line bg-band-lavender p-5">
              {signingIn ? (
                <>
                  <p className="font-bold">Sign in to your account</p>
                  <SignInForm onDone={() => router.push("/")} />
                  <button type="button" onClick={() => setSigningIn(false)} className="min-h-11 self-start font-bold underline underline-offset-4">
                    I'm new: set up an account
                  </button>
                </>
              ) : (
                <p className="font-bold">
                  Already have an account?{" "}
                  <button type="button" onClick={() => setSigningIn(true)} className="min-h-11 underline underline-offset-4">
                    Sign in
                  </button>
                </p>
              )}
            </div>
          )}
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-xl font-bold">Which exams are you studying for?</legend>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(LEVELS) as Level[]).map((l) => {
                const on = level === l;
                return (
                  <label
                    key={l}
                    className={cn(
                      "flex min-h-16 cursor-pointer items-center justify-center rounded-card border border-line px-5 py-3 text-xl font-bold transition-colors",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                      on ? "bg-ink text-paper" : "bg-surface hover:bg-band-sky",
                    )}
                  >
                    <input
                      type="radio"
                      name="level"
                      className="sr-only"
                      checked={on}
                      onChange={() => {
                        if (l !== level) {
                          setLevel(l);
                          setYear(undefined);
                          setChoices([]);
                        }
                      }}
                    />
                    {LEVELS[l]}s
                  </label>
                );
              })}
            </div>
          </fieldset>
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-xl font-bold">What year are you in?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {YEARS[level].map((y) => {
                const on = year === y.v;
                return (
                  <label
                    key={String(y.v)}
                    className={cn(
                      "flex min-h-20 cursor-pointer flex-col justify-center rounded-card border border-line px-5 py-4 transition-colors",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ring has-[:focus-visible]:outline-offset-2",
                      on ? "bg-ink text-paper" : "bg-surface hover:bg-band-sky",
                    )}
                  >
                    <input
                      type="radio"
                      name="year"
                      className="sr-only"
                      checked={on}
                      onChange={() => {
                        setYear(y.v);
                        setError("");
                      }}
                    />
                    <span className="text-xl font-bold">{y.label}</span>
                    <span className={cn("text-sm", on ? "opacity-80" : "text-ink-soft")}>{y.sub}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {series && (
            <p className="rounded-card border border-line bg-band-sky px-5 py-4 font-medium" role="status">
              Your {LEVELS[level]}s: {series.name}, starting{" "}
              {new Date(`${series.firstExam}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              {series.estimated ? " (estimated until the official timetable is published)" : ""}.
            </p>
          )}
          <label className="flex max-w-sm flex-col gap-2 font-bold">
            Choose a username
            <span className="font-medium text-ink-soft">Shown on leaderboards. Don't use your full real name.</span>
            <input
              id="onboarding-username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value.replace(/\s/g, ""));
                setError("");
              }}
              maxLength={20}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={username.length > 0 && !!usernameProblem(username)}
              className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
            />
            {username.length > 0 && usernameProblem(username) && <span className="text-sm font-medium">{usernameProblem(username)}</span>}
          </label>
          <label className="flex max-w-md flex-col gap-2 font-bold">
            Your school or college
            <span className="font-medium text-ink-soft">Your XP counts towards your school on the leaderboard.</span>
            <input
              id="onboarding-school"
              value={school}
              onChange={(e) => {
                setSchool(e.target.value);
                setError("");
              }}
              maxLength={80}
              autoComplete="organization"
              list="school-suggestions"
              placeholder="e.g. Kingsway Academy"
              className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
            />
          </label>
          <datalist id="school-suggestions">
            {suggest.map((x) => (
              <option key={x} value={x} />
            ))}
          </datalist>
          {needsAccount && (
            <label className="flex max-w-sm flex-col gap-2 font-bold">
              Choose a password
              <span className="font-medium text-ink-soft">At least 8 characters. It saves your progress to your account.</span>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                autoComplete="new-password"
                className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
              />
            </label>
          )}
          <label className="flex max-w-sm flex-col gap-2 font-bold">
            First name <span className="font-medium text-ink-soft">Optional. Only you see it.</span>
            <input
              id="onboarding-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              autoComplete="given-name"
              className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
            />
          </label>
        </section>
      )}

      {step === 1 && (
        <section className="flex flex-col gap-5">
          <h1 className="text-[clamp(2.25rem,8vw,5.5rem)] lowercase">your subjects.</h1>
          <p className="text-lg">Tick every {LEVELS[level]} you're taking. {choices.length} chosen.</p>
          <SubjectPicker subjects={subjects.filter((x) => (x.level ?? "gcse") === level)} selected={choices.map((c) => c.id)} onToggle={toggle} />
        </section>
      )}

      {step === 2 && (
        <section className="flex flex-col gap-5">
          <h1 className="text-[clamp(2.25rem,8vw,5.5rem)] lowercase">boards and tiers.</h1>
          <p className="text-lg">Not sure? Check the front of a past paper or ask your teacher. You can change these later in Settings.</p>
          <BoardPicker subjects={subjects} choices={choices} onChoose={choose} />
          {tiered.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-xl">Which tier are you sitting?</h2>
              <ul className="flex flex-col gap-3">
                {tiered.map((c) => {
                  const sName = subjects.find((s) => s.id === c.id)?.name;
                  return (
                    <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface p-4">
                      <span className="font-bold">{sName}</span>
                      <div role="radiogroup" aria-label={`Tier for ${sName}`} className="flex flex-wrap gap-2">
                        {(["foundation", "higher", "unsure"] as const).map((t) => {
                          const on = (tiers[c.id] ?? "unsure") === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              onClick={() => setTiers((x) => ({ ...x, [c.id]: t }))}
                              className={cn("h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-bold", on ? "bg-ink text-paper" : "bg-surface hover:bg-surface-2")}
                            >
                              {t === "unsure" ? "Not sure yet" : t === "higher" ? "Higher" : "Foundation"}
                            </button>
                          );
                        })}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {step === 3 && litSpec && (
        <section className="flex flex-col gap-5">
          <h1 className="text-[clamp(2.25rem,8vw,5.5rem)] lowercase">your set texts.</h1>
          <p className="text-lg">
            Which English Literature books, plays and poems does your school teach? Every school picks different ones, so tick yours and
            we'll only show those.
          </p>
          <SetTextPicker spec={litSpec} selected={texts} onChange={(ids) => {
              setTexts(ids);
              setError("");
            }} />
        </section>
      )}

      {error && (
        <p role="alert" className="rounded-card border border-line bg-rag-red px-4 py-3 font-bold text-on-subject">
          {error}
        </p>
      )}

      <div className="sticky bottom-0 -mx-4 flex items-center justify-between gap-3 border-t border-line bg-paper px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Back
          </Button>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap items-center justify-end gap-2">
          {step === 3 && (
            <Button variant="ghost" onClick={() => next(true)}>
              I don't know yet
            </Button>
          )}
          <Button size="lg" disabled={busy} onClick={() => next()}>
            {step === STEPS.length - 1 ? "Start revising" : "Continue"} <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
