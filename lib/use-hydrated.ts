"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * False during server rendering and hydration, true afterwards. Pages that
 * depend on saved progress show a skeleton until this is true, so returning
 * students never see a flash of the "new student" screen.
 */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
