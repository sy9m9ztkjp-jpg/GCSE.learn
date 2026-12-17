"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sticker, type StickerKind } from "@/components/ui/stickers";

/*
 * The opening "sticker drop": on the first visit of each session, the
 * wordmark slams in letter by letter, stickers fall and bounce into place,
 * a black marquee slides across, then the whole sheet peels up to reveal the
 * site. About 1.5 seconds, skipped entirely under reduced motion, and never
 * shown again in the same session.
 */
const WORD = "GCSE.Learn".split("");
const DROPS: { kind: StickerKind; color: "sun" | "blue" | "lavender" | "mint" | "ember" | "violet"; x: string; y: string; size: number; rot: number }[] = [
  { kind: "star", color: "sun", x: "12%", y: "18%", size: 88, rot: -14 },
  { kind: "bolt", color: "blue", x: "78%", y: "14%", size: 72, rot: 12 },
  { kind: "book", color: "lavender", x: "8%", y: "66%", size: 76, rot: 8 },
  { kind: "atom", color: "mint", x: "82%", y: "62%", size: 80, rot: -10 },
  { kind: "rocket", color: "ember", x: "46%", y: "76%", size: 64, rot: 18 },
  { kind: "check", color: "violet", x: "60%", y: "10%", size: 56, rot: -6 },
];

export function Splash() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || sessionStorage.getItem("gcse-splash")) return;
      sessionStorage.setItem("gcse-splash", "1");
    } catch {
      return;
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          aria-hidden="true"
          className="fixed inset-0 z-[100] overflow-hidden border-b border-black bg-[#dceeff]"
          initial={{ y: 0 }}
          exit={{ y: "-100%", borderBottomLeftRadius: 80, borderBottomRightRadius: 80 }}
          transition={{ duration: 0.55, ease: [0.7, 0, 0.3, 1] }}
        >
          {DROPS.map((d, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: d.x, top: d.y }}
              initial={{ y: "-120vh", rotate: d.rot - 40 }}
              animate={{ y: 0, rotate: d.rot }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 + i * 0.07 }}
            >
              <Sticker kind={d.kind} color={d.color} size={d.size} />
            </motion.div>
          ))}
          <div className="absolute inset-0 grid place-items-center">
            <p className="flex font-display text-[clamp(3.5rem,14vw,10rem)] leading-none text-black">
              {WORD.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 80, opacity: 0, scale: 0.6 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18, delay: i * 0.04 }}
                  className={ch === "." ? "text-[#5c4ade]" : undefined}
                >
                  {ch}
                </motion.span>
              ))}
            </p>
          </div>
          <motion.div
            className="absolute inset-x-0 bottom-[12%] -rotate-2 border-y border-black bg-black py-3 text-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.032em]">
              {"Revise smarter  ✦  Notes  ✦  1,600+ questions  ✦  Flashcards  ✦  Past papers  ✦  Planner  ✦  ".repeat(3)}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
