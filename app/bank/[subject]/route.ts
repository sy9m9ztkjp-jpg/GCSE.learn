import { getSubjects } from "@/lib/content";
import { questionsForSubject } from "@/lib/bank";

/*
 * Every question for one subject as static JSON, built at deploy time. The
 * question bank loads one subject at a time so pages stay light.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return getSubjects().map((s) => ({ subject: s.id }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  return Response.json(questionsForSubject(subject));
}
