"use client";

import type { ReactNode } from "react";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { isSetUp } from "@/lib/types";

/**
 * The home page: the server-rendered landing for visitors, the dashboard for
 * students who have set up. The landing is in the HTML so search engines see it.
 */
export function HomeSwitch({ landing, dashboard }: { landing: ReactNode; dashboard: ReactNode }) {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  if (hydrated && isSetUp(profile)) return <>{dashboard}</>;
  return (
    <>
      {landing}
      {/* Returning students see the dashboard skeleton while the page loads. */}
      <div className="hidden [[data-setup]_&]:block">{dashboard}</div>
    </>
  );
}
