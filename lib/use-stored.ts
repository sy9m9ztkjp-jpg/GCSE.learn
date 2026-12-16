"use client";

import { useCallback, useSyncExternalStore } from "react";
import { getStorage } from "@/lib/storage";

/**
 * React hook over the storage interface. Returns the fallback during server
 * rendering and the first client render, so hydration never mismatches.
 */
export function useStored<T>(key: string, fallback: T): [T, (value: T | ((prev: T) => T)) => void] {
  const storage = getStorage();

  const subscribe = useCallback(
    (onChange: () => void) => storage.subscribe((k) => k === key && onChange()),
    [storage, key],
  );
  // Snapshot as a string so React can compare it cheaply between renders.
  const raw = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(storage.get(key, fallback)),
    () => JSON.stringify(fallback),
  );
  const value = JSON.parse(raw) as T;

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = storage.get(key, fallback);
      storage.set(key, typeof next === "function" ? (next as (p: T) => T)(prev) : next);
    },
    // fallback is intentionally excluded: callers pass literals.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storage, key],
  );

  return [value, set];
}
