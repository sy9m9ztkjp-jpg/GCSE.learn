import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { EmptyState } from "@/components/ui/states";

export const metadata = { title: "Planner" };

// Placeholder until this feature's phase is built.
export default function Page() {
  return (
    <>
      <PageHeader title="Planner" crumbs={[{ label: "Home", href: "/" }, { label: "Planner" }]} />
      <EmptyState icon={<CalendarDays />} title="Your revision planner" body="Exam countdowns and a drag-and-drop weekly timetable will live here." />
    </>
  );
}
