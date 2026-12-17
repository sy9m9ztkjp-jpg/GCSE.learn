"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { CalendarPlus, Check, ChevronLeft, ChevronRight, GripVertical, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { StickerCluster } from "@/components/ui/stickers";
import { useProfile } from "@/lib/profile";
import { useStored } from "@/lib/use-stored";
import { useHydrated } from "@/lib/use-hydrated";
import { useRag } from "@/lib/progress";
import { logActivity } from "@/lib/activity";
import { seriesFor } from "@/config/exams";
import {
  DEFAULT_SETTINGS,
  addDays,
  myExams,
  suggestWeek,
  weekStart,
  type CustomExam,
  type PlanSettings,
  type Session,
} from "@/lib/planner";
import type { SubjectSummary } from "@/lib/types";
import type { TopicIndexItem } from "@/lib/content-types";
import { cn, daysUntil, subjectStyle, todayISO } from "@/lib/utils";

const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(`${iso}T12:00`).toLocaleDateString("en-GB", opts);

/*
 * Exam countdown + weekly revision timetable. Sessions can be dragged between
 * days (dnd-kit, with keyboard support), and every drag action also has a
 * "Move to" menu so nothing depends on dragging (UI/UX Pro Max: dragging
 * movements, WCAG 2.2).
 */
export function Planner({ subjects, topics }: { subjects: SubjectSummary[]; topics: TopicIndexItem[] }) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [rag] = useRag();
  const [sessions, setSessions] = useStored<Session[]>("plan-sessions", []);
  const [custom, setCustom] = useStored<CustomExam[]>("custom-exams", []);
  const [settings, setSettings] = useStored<PlanSettings>("plan-settings", DEFAULT_SETTINGS);
  const [start, setStart] = useState(() => weekStart());
  const [adding, setAdding] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }), useSensor(KeyboardSensor));
  const name = (id: string) => (id === "review" ? "Review" : subjects.find((s) => s.id === id)?.name ?? id);
  const exams = useMemo(() => myExams(profile, custom), [profile, custom]);
  const today = todayISO();
  const upcoming = exams.filter((e) => e.date >= today);
  const next = upcoming[0];
  const series = seriesFor(profile.yearGroup);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const week = sessions.filter((s) => s.date >= days[0] && s.date <= days[6]);

  if (!hydrated) return <Skeleton className="h-[32rem]" />;

  const update = (id: string, patch: Partial<Session>) => {
    setSessions((all) => all.map((s) => (s.id === id ? { ...s, ...patch } : s)));
    if (patch.done) logActivity();
  };
  const remove = (id: string) => setSessions((all) => all.filter((s) => s.id !== id));
  const suggest = () => {
    const fresh = suggestWeek({ start, profile, topics, rag, exams, settings });
    // Keep anything already ticked off; replace the rest of this week.
    setSessions((all) => [...all.filter((s) => s.date < days[0] || s.date > days[6] || s.done), ...fresh.filter((f) => !all.some((a) => a.id === f.id && a.done))]);
  };
  const onDragEnd = (e: DragEndEvent) => {
    if (e.over) update(String(e.active.id), { date: String(e.over.id) });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Countdown */}
      <section aria-labelledby="countdown" className="relative flex flex-col gap-4 overflow-hidden rounded-hero border border-line bg-band-sky p-6 sm:p-10">
        <h2 id="countdown" className="sr-only">
          Exam countdown
        </h2>
        {next ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="text-sm font-bold uppercase tracking-[0.032em]">Your next exam</p>
              <StickerCluster className="hidden md:flex" stickers={[["clock", "sun"], ["star", "white"], ["bolt", "violet"]]} />
            </div>
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
              <p className="font-display text-[clamp(5rem,18vw,11rem)] leading-[0.9]">{Math.max(0, daysUntil(next.date))}</p>
              <p className="pb-2 text-xl font-bold">
                days until {name(next.subject)}, {next.paper}
                <span className="block text-base font-medium text-ink-soft">
                  {fmt(next.date, { weekday: "long", day: "numeric", month: "long" })}
                  {next.session ? `, ${next.session === "AM" ? "morning" : "afternoon"}` : ""}
                </span>
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm font-bold uppercase tracking-[0.032em]">Your exams start</p>
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
              <p className="font-display text-[clamp(5rem,18vw,11rem)] leading-[0.9]">{Math.max(0, daysUntil(series.firstExam))}</p>
              <p className="pb-2 text-xl font-bold">days until {series.name}</p>
            </div>
          </>
        )}
        <p className="text-sm text-ink-soft">
          {series.name} runs {fmt(series.firstExam, { day: "numeric", month: "long" })} to {fmt(series.lastExam, { day: "numeric", month: "long" })}
          {series.estimated ? " (estimated: the official timetable is published about a year before)" : ""}. Results day is{" "}
          {fmt(series.resultsDay, { day: "numeric", month: "long" })}. Check dates against your school's timetable.
        </p>
      </section>

      {/* Exams list */}
      <section aria-labelledby="exams" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="exams" className="text-2xl">
            Your exams
          </h2>
          <Button variant="secondary" size="sm" onClick={() => setAdding((v) => !v)} aria-expanded={adding}>
            <CalendarPlus /> Add an exam
          </Button>
        </div>
        {adding && (
          <form
            className="grid gap-3 rounded-card border border-line bg-surface p-5 sm:grid-cols-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const date = String(f.get("date") || "");
              const paper = String(f.get("paper") || "").trim();
              if (!date || !paper) return;
              setCustom((c) => [...c, { id: `c-${Date.now()}`, subject: String(f.get("subject")), paper, date }]);
              setAdding(false);
            }}
          >
            <label className="flex flex-col gap-1 text-sm font-bold">
              Subject
              <select id="exam-subject" name="subject" className="h-11 rounded-input border border-line bg-surface px-3 text-base font-medium">
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              Paper
              <input id="exam-paper" name="paper" required placeholder="e.g. Paper 1" className="h-11 rounded-input border border-line bg-surface px-3 text-base font-medium" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              Date
              <input id="exam-date" name="date" type="date" required className="h-11 rounded-input border border-line bg-surface px-3 text-base font-medium" />
            </label>
            <Button type="submit" className="self-end">
              Save exam
            </Button>
          </form>
        )}
        {exams.length === 0 ? (
          <EmptyState
            icon={<CalendarPlus />}
            title="No exams yet"
            body="Choose your subjects in Settings and we'll fill in the official dates, or add your own."
            action={
              <Button asChild variant="secondary" size="sm">
                <Link href="/settings">Choose subjects</Link>
              </Button>
            }
          />
        ) : (
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((e) => {
              const d = daysUntil(e.date);
              return (
                <li
                  key={e.id}
                  style={subjectStyle(e.subject)}
                  className={cn("flex items-center gap-3 rounded-card border border-line p-3", d < 0 ? "bg-surface-2 opacity-60" : "bg-surface")}
                >
                  <span className="grid w-14 shrink-0 place-items-center rounded-input border border-line bg-subject py-1 text-on-subject">
                    <span className="font-display text-2xl leading-none">{fmt(e.date, { day: "numeric" })}</span>
                    <span className="text-xs font-bold">{fmt(e.date, { month: "short" })}</span>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-bold">{name(e.subject)}</span>
                    <span className="truncate text-sm text-ink-soft">
                      {e.paper}
                      {e.session ? ` · ${e.session}` : ""} · {d < 0 ? "done" : d === 0 ? "today" : `${d} days`}
                    </span>
                  </span>
                  {e.custom && (
                    <button
                      onClick={() => setCustom((c) => c.filter((x) => x.id !== e.id))}
                      aria-label={`Remove ${name(e.subject)} ${e.paper}`}
                      className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-surface-2"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* Weekly timetable */}
      <section aria-labelledby="week" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="week" className="text-2xl">
            Revision timetable
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Previous week" onClick={() => setStart(addDays(start, -7))}>
              <ChevronLeft />
            </Button>
            <span className="min-w-36 text-center text-sm font-bold">Week of {fmt(start, { day: "numeric", month: "short" })}</span>
            <Button variant="ghost" size="icon" aria-label="Next week" onClick={() => setStart(addDays(start, 7))}>
              <ChevronRight />
            </Button>
            <Button variant="violet" size="sm" onClick={suggest} disabled={!profile.onboarded}>
              <Sparkles /> Suggest my week
            </Button>
          </div>
        </div>
        <p className="text-sm text-ink-soft">
          Suggestions favour topics you rated red or amber and subjects with the soonest exams. Drag sessions between days, or use the Move menu.
        </p>

        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="grid gap-3 md:grid-cols-7">
            {days.map((date, i) => (
              <DayColumn key={date} date={date} label={DAY[i]} isToday={date === today}>
                {week
                  .filter((s) => s.date === date)
                  .map((s) => (
                    <SessionCard key={s.id} s={s} name={name(s.subject)} days={days} onUpdate={update} onRemove={remove} />
                  ))}
              </DayColumn>
            ))}
          </div>
        </DndContext>

        <Card tone="muted" className="flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-3 text-sm font-bold">
            Sessions on school days
            <input
              id="per-weekday"
              type="number"
              min={0}
              max={6}
              value={settings.weekday}
              onChange={(e) => setSettings({ ...settings, weekday: Math.max(0, Math.min(6, Number(e.target.value) || 0)) })}
              className="h-11 w-16 rounded-input border border-line bg-surface px-2 text-base"
            />
          </label>
          <label className="flex items-center gap-3 text-sm font-bold">
            Sessions at weekends
            <input
              id="per-weekend"
              type="number"
              min={0}
              max={8}
              value={settings.weekend}
              onChange={(e) => setSettings({ ...settings, weekend: Math.max(0, Math.min(8, Number(e.target.value) || 0)) })}
              className="h-11 w-16 rounded-input border border-line bg-surface px-2 text-base"
            />
          </label>
          <span className="text-sm text-ink-soft">Each session is 30 minutes, plus a 10-minute flashcard review.</span>
        </Card>
      </section>
    </div>
  );
}

function DayColumn({ date, label, isToday, children }: { date: string; label: string; isToday: boolean; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: date });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex min-h-32 flex-col gap-2 rounded-card border border-line p-2 transition-colors",
        isToday ? "bg-volt" : "bg-surface",
        isOver && "bg-band-lavender",
      )}
    >
      <p className="px-1 text-sm font-bold">
        {label} <span className="font-medium text-ink-soft">{fmt(date, { day: "numeric" })}</span>
        {isToday && <span className="sr-only"> (today)</span>}
      </p>
      {children}
    </div>
  );
}

function SessionCard({
  s,
  name,
  days,
  onUpdate,
  onRemove,
}: {
  s: Session;
  name: string;
  days: string[];
  onUpdate: (id: string, patch: Partial<Session>) => void;
  onRemove: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: s.id });
  return (
    <div
      ref={setNodeRef}
      style={{ ...(s.subject === "review" ? {} : subjectStyle(s.subject)), transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }}
      className={cn(
        "flex flex-col gap-1.5 rounded-input border border-line p-2 text-sm",
        s.subject === "review" ? "bg-surface-2" : "bg-subject text-on-subject",
        s.done && "opacity-55",
        isDragging && "z-10 rotate-2",
      )}
    >
      <div className="flex items-start gap-1">
        <button
          {...listeners}
          {...attributes}
          aria-label={`Drag ${s.title} to another day`}
          className="grid size-7 shrink-0 cursor-grab place-items-center rounded-full hover:bg-black/10 active:cursor-grabbing"
        >
          <GripVertical className="size-4" aria-hidden="true" />
        </button>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-xs font-bold">{name}</span>
          {s.href ? (
            <Link href={s.href} className={cn("font-bold leading-tight underline-offset-2 hover:underline", s.done && "line-through")}>
              {s.title}
            </Link>
          ) : (
            <span className={cn("font-bold leading-tight", s.done && "line-through")}>{s.title}</span>
          )}
          <span className="text-xs">{s.minutes} min</span>
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onUpdate(s.id, { done: !s.done })}
          aria-pressed={s.done}
          aria-label={s.done ? `Mark ${s.title} as not done` : `Mark ${s.title} as done`}
          className={cn("grid size-8 cursor-pointer place-items-center rounded-full border border-line", s.done ? "bg-violet text-violet-ink" : "bg-surface text-ink")}
        >
          <Check className="size-4" aria-hidden="true" />
        </button>
        <label className="sr-only" htmlFor={`move-${s.id}`}>
          Move {s.title} to
        </label>
        <select
          id={`move-${s.id}`}
          value={s.date}
          onChange={(e) => onUpdate(s.id, { date: e.target.value })}
          className="h-8 min-w-0 flex-1 rounded-full border border-line bg-surface px-2 text-xs text-ink"
        >
          {days.map((d, i) => (
            <option key={d} value={d}>
              {DAY[i]}
            </option>
          ))}
        </select>
        <button
          onClick={() => onRemove(s.id)}
          aria-label={`Remove ${s.title}`}
          className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-black/10"
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
