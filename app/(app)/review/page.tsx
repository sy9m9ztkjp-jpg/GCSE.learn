import { Layers } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { EmptyState } from "@/components/ui/states";

export const metadata = { title: "Review" };

// Placeholder until this feature's phase is built.
export default function Page() {
  return (
    <>
      <PageHeader title="Review" crumbs={[{ label: "Home", href: "/" }, { label: "Review" }]} />
      <EmptyState icon={<Layers />} title="Flashcards due today" body="Spaced-repetition review of every topic you've started will live here." />
    </>
  );
}
