/**
 * Progress storage.
 *
 * Everything the app saves (ratings, flashcard schedules, quiz results, paper
 * scores, planner, streak) goes through this interface. Today it is backed by
 * localStorage; to add accounts later, write a SupabaseAdapter with the same
 * three methods and swap it in `getStorage()` — no component needs to change.
 */
export interface StorageAdapter {
  get<T>(key: string, fallback: T): T;
  set<T>(key: string, value: T): void;
  /** Delete a saved value, so the next get() returns its fallback. */
  remove(key: string): void;
  /** Called with the key whenever any value changes (this tab or another). */
  subscribe(listener: (key: string) => void): () => void;
}

const PREFIX = "gcse-learn:v1:";

class LocalStorageAdapter implements StorageAdapter {
  private listeners = new Set<(key: string) => void>();

  constructor() {
    if (typeof window !== "undefined") {
      // Keep several open tabs in sync.
      window.addEventListener("storage", (e) => {
        if (e.key?.startsWith(PREFIX)) this.emit(e.key.slice(PREFIX.length));
      });
    }
  }

  get<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      // Private mode, quota or corrupted JSON: behave as if nothing was saved.
      return fallback;
    }
  }

  set<T>(key: string, value: T) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* Storage unavailable — progress lasts for this visit only. */
    }
    this.emit(key);
  }

  remove(key: string) {
    try {
      window.localStorage.removeItem(PREFIX + key);
    } catch {
      /* nothing to remove */
    }
    this.emit(key);
  }

  subscribe(listener: (key: string) => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(key: string) {
    this.listeners.forEach((l) => l(key));
  }
}

let instance: StorageAdapter | null = null;

/** The one place that decides which backend is used. */
export function getStorage(): StorageAdapter {
  if (!instance) instance = new LocalStorageAdapter();
  return instance;
}

/** Every saved value, for syncing to an account. */
export function exportAll(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (typeof window === "undefined") return out;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k?.startsWith(PREFIX)) continue;
    try {
      out[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k) ?? "null");
    } catch {
      /* skip unreadable values */
    }
  }
  return out;
}

/** Replace saved values with ones from an account. */
export function importAll(data: Record<string, unknown>) {
  const s = getStorage();
  for (const [k, v] of Object.entries(data)) s.set(k, v);
}
