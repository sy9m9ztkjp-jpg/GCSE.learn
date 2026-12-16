"use client";

import { useStored } from "@/lib/use-stored";
import { EMPTY_PROFILE, type Profile } from "@/lib/types";

/** The student's subjects and boards, saved through the storage interface. */
export function useProfile() {
  return useStored<Profile>("profile", EMPTY_PROFILE);
}
