import { ArrowRight, Flame, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { ThemeSwitch, FontSwitch } from "@/components/preferences";
import { subjectStyle } from "@/lib/utils";

/*
 * Phase 1 preview: the design system on one page, so the first Vercel deploy
 * shows the tokens and core components in light and dark mode.
 * Kept at /design as a living style guide.
 */
const subjects = [
  ["maths", "Maths"],
  ["english-language", "English Language"],
  ["english-literature", "English Literature"],
  ["biology", "Biology"],
  ["chemistry", "Chemistry"],
  ["physics", "Physics"],
  ["history", "History"],
  ["geography", "Geography"],
] as const;

export const metadata = { title: "Design system" };

export default function DesignPreview() {
  return (
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4">
        <p className="font-display text-lg font-bold text-primary">GCSE.Learn</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Revise like you mean it.</h1>
        <p className="max-w-xl text-base text-ink-soft">
          Design system preview. Every colour, font and component the site is built from.
        </p>
        <div className="flex flex-wrap gap-3">
          <ThemeSwitch />
          <FontSwitch />
        </div>
      </header>

      <section aria-labelledby="buttons" className="flex flex-col gap-4">
        <h2 id="buttons" className="text-xl font-bold">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Start quiz <ArrowRight /></Button>
          <Button variant="secondary">Browse subjects</Button>
          <Button variant="volt">Claim streak</Button>
          <Button variant="ghost">Skip</Button>
        </div>
      </section>

      <section aria-labelledby="subjects" className="flex flex-col gap-4">
        <h2 id="subjects" className="text-xl font-bold">Subject colours</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map(([id, name], i) => (
            <Card key={id} interactive style={subjectStyle(id)} className="flex items-center gap-4">
              <ProgressRing value={[72, 45, 30, 88, 15, 60, 52, 40][i]} label={`${name} progress`} size={56} stroke={7} />
              <div className="min-w-0">
                <CardTitle className="truncate">{name}</CardTitle>
                <Badge tone="subject">AQA</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="cards" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <h2 id="cards" className="sr-only">Cards and states</h2>
        <Card tone="volt" className="flex flex-col gap-2">
          <Flame aria-hidden="true" className="size-8" />
          <p className="font-display text-3xl font-extrabold">12 days</p>
          <p>Your revision streak. Keep it going today.</p>
        </Card>
        <Card className="flex flex-col gap-3">
          <CardTitle>Confidence</CardTitle>
          <div className="flex flex-wrap gap-2">
            <Badge tone="red">Not yet</Badge>
            <Badge tone="amber">Getting there</Badge>
            <Badge tone="green">Got it</Badge>
          </div>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
        </Card>
        <EmptyState
          icon={<BookOpen />}
          title="No flashcards due"
          body="You're all caught up. Learn a new topic to add more cards."
          action={<Button variant="secondary" size="sm">Pick a topic</Button>}
        />
      </section>
    </main>
  );
}
