"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { isSetUp } from "@/lib/types";

/**
 * Sends anyone who hasn't answered the one-off setup questions (school year,
 * subjects, boards) to /onboarding before they use the rest of the site.
 */
export function SetupGate() {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const router = useRouter();
  useEffect(() => {
    if (hydrated && !isSetUp(profile)) router.replace("/onboarding");
  }, [hydrated, profile, router]);
  return null;
}
