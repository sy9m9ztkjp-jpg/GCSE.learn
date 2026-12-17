"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sticker } from "@/components/ui/stickers";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { BOARDS, type SubjectSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * Chat with the AI tutor. Messages stay in memory only: nothing is saved,
 * so closing the page clears the conversation.
 */
type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "Explain this topic simply",
  "Quiz me with 3 exam-style questions",
  "Mark my answer",
  "What do examiners look for?",
];

export function TutorChat({ subjects }: { subjects: SubjectSummary[] }) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSubject(q.get("subject") ?? "");
    setTopic(q.get("topic") ?? "");
  }, []);
  useEffect(() => {
    if (hydrated && !subject && profile.subjects[0]) setSubject(profile.subjects[0].id);
  }, [hydrated, subject, profile.subjects]);
  useEffect(() => endRef.current?.scrollIntoView({ block: "end" }), [messages]);

  const mine = profile.subjects.find((s) => s.id === subject);
  const sName = subjects.find((s) => s.id === subject)?.name;

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: t }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    setError(null);
    const ctrl = new AbortController();
    abort.current = ctrl;
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          messages: next,
          context: {
            subject: sName,
            board: mine ? BOARDS[mine.board].name : undefined,
            topic: topic || undefined,
            year: profile.yearGroup ? (profile.yearGroup === "resit" ? "resitting" : `Year ${profile.yearGroup}`) : undefined,
            tier: profile.tiers?.[subject],
          },
        }),
      });
      if (!res.ok || !res.body) {
        const code = (await res.json().catch(() => ({}))).error;
        throw new Error(
          code === "not-configured"
            ? "The tutor isn't switched on for this site yet."
            : code === "rate-limited"
              ? "You've sent a lot of messages this hour. Take a break and try again soon."
              : "The tutor couldn't answer just now. Try again.",
        );
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: copy[copy.length - 1].content + chunk };
          return copy;
        });
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError((e as Error).message);
        setMessages((m) => (m[m.length - 1]?.content ? m : m.slice(0, -2)));
        setInput(t);
      }
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold">
          Subject
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="h-12 rounded-input border border-line bg-surface px-3 text-base font-medium"
          >
            {subjects
              .filter((s) => !profile.subjects.length || profile.subjects.some((p) => p.id === s.id))
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-bold">
          Topic <span className="font-medium text-ink-soft">Optional</span>
          <input
            value={topic.replace(/-/g, " ")}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={80}
            placeholder="e.g. quadratic equations"
            className="h-12 rounded-input border border-line bg-surface px-4 text-base font-medium"
          />
        </label>
      </div>

      <div aria-live="polite" className="flex min-h-80 flex-col gap-4 rounded-card border border-line bg-surface p-4 sm:p-6">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-8 text-center">
            <Sticker kind="brain" color="mint" size={72} rotate={-6} />
            <p className="max-w-md text-lg font-bold">Ask anything about {sName ?? "your subjects"}.</p>
            <p className="max-w-md text-ink-soft">
              The tutor gives hints first so you do the thinking. Paste an answer and it will tell you how to push it up a level.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => (s === "Mark my answer" ? setInput("Mark my answer to this question:\n\nQuestion: \n\nMy answer: ") : send(s))}
                  className="min-h-11 cursor-pointer rounded-full border border-line bg-paper px-4 text-sm font-bold hover:bg-surface-2"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-card border border-line px-4 py-3",
                  m.role === "user" ? "bg-ink text-paper" : "bg-band-sky text-ink",
                )}
              >
                <span className="sr-only">{m.role === "user" ? "You: " : "Tutor: "}</span>
                {m.content || <span className="inline-block animate-pulse font-bold motion-reduce:animate-none">Thinking…</span>}
              </div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {error && (
        <p role="alert" className="rounded-card border border-line bg-rag-red px-4 py-3 font-bold text-on-subject">
          {error}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        className="sticky bottom-24 flex items-end gap-2 rounded-card border border-line bg-paper p-2 lg:bottom-6"
      >
        <label htmlFor="tutor-input" className="sr-only">
          Message the tutor
        </label>
        <textarea
          id="tutor-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send(input);
            }
          }}
          rows={Math.min(6, Math.max(1, input.split("\n").length))}
          maxLength={4000}
          placeholder="Ask a question or paste your answer"
          className="max-h-48 min-h-12 flex-1 resize-none rounded-input bg-transparent px-3 py-3 text-base"
        />
        {busy ? (
          <Button type="button" size="icon" variant="secondary" aria-label="Stop" onClick={() => abort.current?.abort()}>
            <Square />
          </Button>
        ) : (
          <Button type="submit" size="icon" aria-label="Send" disabled={!input.trim()}>
            <ArrowUp />
          </Button>
        )}
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
        <p>AI can make mistakes. Check important facts against your notes or ask your teacher. Don't share personal details.</p>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              abort.current?.abort();
              setMessages([]);
              setError(null);
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-bold text-ink underline underline-offset-4"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> New chat
          </button>
        )}
      </div>
      <p className="text-sm text-ink-soft">
        Feeling worried or overwhelmed? Talk to someone you trust, or contact{" "}
        <a href="https://www.childline.org.uk" target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4">
          Childline
        </a>{" "}
        free on 0800 1111.
      </p>
    </div>
  );
}
