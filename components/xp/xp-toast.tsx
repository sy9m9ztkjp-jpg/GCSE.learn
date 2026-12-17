"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { XP_EVENT } from "@/lib/xp";

/** "+10 XP" pops up briefly whenever XP is earned anywhere on the site. */
export function XpToast() {
  const reduce = useReducedMotion();
  const [pops, setPops] = useState<{ id: number; amount: number }[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const amount = (e as CustomEvent<{ amount: number }>).detail.amount;
      const id = Date.now() + Math.random();
      setPops((p) => [...p.slice(-2), { id, amount }]);
      setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1400);
    };
    window.addEventListener(XP_EVENT, on);
    return () => window.removeEventListener(XP_EVENT, on);
  }, []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-28 right-4 z-50 flex flex-col items-end gap-2 lg:bottom-8 lg:right-8">
      <AnimatePresence>
        {pops.map((p) => (
          <motion.p
            key={p.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.6, rotate: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, y: reduce ? 0 : -16 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className="rounded-full border border-line bg-volt px-4 py-2 font-display text-xl text-volt-ink"
          >
            +{p.amount} XP
          </motion.p>
        ))}
      </AnimatePresence>
    </div>
  );
}
