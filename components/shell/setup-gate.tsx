"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useProfile } from "@/lib/profile";
import { useHydrated } from "@/lib/use-hydrated";
import { isSetUp } from "@/lib/types";

/** Pages that only make sense once a student has set up their exams. */
const PERSONAL = ["/review", "/planner", "/xp", "/leaderboard"];

/**
 * Anyone can browse subjects, notes, lessons and questions. Personal pages
 * (flashcard reviews, planner, XP, leaderboard) send students to the one-off
 * setup first. The home page shows a landing page until then.
 */
export function SetupGate() {
  const hydrated = useHydrated();
  const [profile] = useProfile();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    if (hydrated && !isSetUp(profile) && PERSONAL.some((p) => path.startsWith(p))) router.replace("/onboarding");
  }, [hydrated, profile, router, path]);
  return null;
}
