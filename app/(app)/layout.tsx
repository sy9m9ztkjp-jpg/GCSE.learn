import { Sidebar, MobileHeader, BottomTabs } from "@/components/shell/app-nav";
import { SearchPalette } from "@/components/search/search-palette";
import { SetupGate } from "@/components/shell/setup-gate";
import { XpToast } from "@/components/xp/xp-toast";
import { CloudSync } from "@/components/shell/cloud-sync";
import { getSearchIndex } from "@/lib/search-index";

/** Shell for every main page: sidebar on desktop, header + bottom tabs on mobile. */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader />
        <main id="main" className="mx-auto w-full max-w-[1360px] flex-1 px-4 pb-32 pt-6 sm:px-6 lg:pb-12 lg:pt-10">
          {children}
        </main>
      </div>
      <BottomTabs />
      <SearchPalette items={getSearchIndex()} />
      <SetupGate />
      <XpToast />
      <CloudSync />
    </div>
  );
}
