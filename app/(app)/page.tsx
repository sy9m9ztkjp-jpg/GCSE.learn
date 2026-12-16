import { Dashboard } from "@/components/dashboard/dashboard";
import { getSubjectSummaries } from "@/lib/content";

export default function HomePage() {
  return <Dashboard subjects={getSubjectSummaries()} />;
}
