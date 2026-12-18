"use client";

import { useEffect } from "react";
import { getStorage, exportAll, importAll } from "@/lib/storage";
import { XP_EVENT } from "@/lib/xp";
import { addXpRemote, cloudEnabled, currentSession, pullProgress, pushProgress, SESSION_EVENT } from "@/lib/cloud";

/*
 * Keeps a signed-in student's progress in their account. On sign-in, the
 * newer of the account copy and this device wins; after that every change is
 * pushed a few seconds later. XP is sent to the leaderboard in small batches.
 */
const CHANGED = "dot-learn:changed-at";

export function CloudSync() {
  useEffect(() => {
    if (!cloudEnabled()) return;
    const storage = getStorage();
    let pushTimer: ReturnType<typeof setTimeout> | undefined;
    let applying = false;
    let pendingXp = 0;

    const schedulePush = () => {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => {
        if (currentSession()) pushProgress(exportAll()).catch(() => {});
      }, 4000);
    };

    const start = async () => {
      if (!currentSession()) return;
      try {
        const remote = await pullProgress();
        const localAt = Number(localStorage.getItem(CHANGED) ?? 0);
        const local = exportAll();
        const localEmpty = !(local.profile as { onboarded?: boolean } | undefined)?.onboarded;
        if (remote && (localEmpty || new Date(remote.updated_at).getTime() > localAt)) {
          applying = true;
          importAll(remote.data);
          applying = false;
        } else schedulePush();
      } catch {
        /* offline: try again next visit */
      }
    };

    const off = storage.subscribe(() => {
      if (applying) return;
      localStorage.setItem(CHANGED, String(Date.now()));
      schedulePush();
    });
    const onXp = (e: Event) => {
      pendingXp += (e as CustomEvent<{ amount: number }>).detail.amount;
    };
    const flush = setInterval(() => {
      if (!pendingXp || !currentSession()) return;
      const amt = Math.min(200, pendingXp);
      pendingXp -= amt;
      addXpRemote(amt).catch(() => (pendingXp += amt));
    }, 5000);

    window.addEventListener(XP_EVENT, onXp);
    window.addEventListener(SESSION_EVENT, start);
    start();
    return () => {
      off();
      clearInterval(flush);
      clearTimeout(pushTimer);
      window.removeEventListener(XP_EVENT, onXp);
      window.removeEventListener(SESSION_EVENT, start);
    };
  }, []);
  return null;
}
