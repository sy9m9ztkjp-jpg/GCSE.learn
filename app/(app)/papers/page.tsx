import { FileText } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { EmptyState } from "@/components/ui/states";

export const metadata = { title: "Past papers" };

// Placeholder until this feature's phase is built.
export default function Page() {
  return (
    <>
      <PageHeader title="Past papers" crumbs={[{ label: "Home", href: "/" }, { label: "Past papers" }]} />
      <EmptyState icon={<FileText />} title="Past papers and mark schemes" body="Every paper for your boards, with filters, ticks and scores, will live here." />
    </>
  );
}
