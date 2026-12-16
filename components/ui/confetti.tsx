"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

const COLOURS = ["#4da2ff", "#55db9c", "#e9ccff", "#fb4903", "#ffd731", "#5c4ade"];

/**
 * A short burst of sticker-coloured confetti for milestones (a great quiz
 * score, a finished review). Skipped entirely under reduced motion.
 */
export function Confetti({ pieces = 60 }: { pieces?: number }) {
  const reduce = useReducedMotion();
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
        delay: (i % 10) * 0.04,
        rotate: (i * 47) % 360,
        colour: COLOURS[i % COLOURS.length],
        w: 8 + (i % 3) * 4,
      })),
    [pieces],
  );
  if (reduce) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute top-0 block border border-black"
          style={{ left: `${50 + b.x * 50}%`, width: b.w, height: b.w * 0.6, background: b.colour }}
          initial={{ y: -40, rotate: 0, opacity: 1 }}
          animate={{ y: "105vh", rotate: b.rotate + 540, opacity: [1, 1, 0] }}
          transition={{ duration: 2.2, delay: b.delay, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
    </div>
  );
}
