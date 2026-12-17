import { tutorSystemPrompt } from "@/lib/tutor-prompt";

/*
 * AI tutor endpoint. Streams a reply from Anthropic's Messages API as plain
 * text. Needs ANTHROPIC_API_KEY in the Vercel project's environment
 * variables; without it the tutor says it isn't set up yet.
 * Optional: TUTOR_MODEL (defaults to a fast, low-cost model).
 */
export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = process.env.TUTOR_MODEL || "claude-haiku-5-5";
const MAX_TURNS = 24;
const MAX_CHARS = 4000;

// Best-effort limit per visitor. Serverless instances don't share memory, so
// for a busy site move this to a shared store (for example Upstash Redis).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 40; // 40 messages an hour
}

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: "not-configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "rate-limited" }, { status: 429 });

  let body: { messages?: Msg[]; context?: Record<string, string> };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }
  const messages = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return Response.json({ error: "bad-request" }, { status: 400 });
  // The API expects the conversation to start with the student.
  while (messages[0]?.role === "assistant") messages.shift();

  const c = body.context ?? {};
  const pick = (k: string) => (typeof c[k] === "string" ? c[k].slice(0, 80) : undefined);
  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      stream: true,
      system: tutorSystemPrompt({ subject: pick("subject"), board: pick("board"), topic: pick("topic"), year: pick("year"), tier: pick("tier") }),
      messages,
    }),
  });
  if (!upstream.ok || !upstream.body) {
    console.error("tutor upstream", upstream.status, await upstream.text().catch(() => ""));
    return Response.json({ error: "upstream" }, { status: 502 });
  }

  // Turn Anthropic's server-sent events into a plain stream of text.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buf = "";
  const stream = upstream.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, ctrl) {
        buf += decoder.decode(chunk, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const ev = JSON.parse(line.slice(5));
            if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") ctrl.enqueue(encoder.encode(ev.delta.text));
          } catch {
            /* ignore keep-alives and partial lines */
          }
        }
      },
    }),
  );
  return new Response(stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
