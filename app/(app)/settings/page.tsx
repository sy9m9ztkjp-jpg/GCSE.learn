import { PageHeader } from "@/components/shell/page-header";
import { SettingsPanel } from "@/components/settings/settings-panel";
import { getSubject, getSubjectSummaries } from "@/lib/content";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" crumbs={[{ label: "Home", href: "/" }, { label: "Settings" }]} />
      <SettingsPanel subjects={getSubjectSummaries()} litBoards={getSubject("english-literature")?.boards ?? {}} />
    </>
  );
}
