/**
 * Full-bleed black marquee band (Slush): uppercase, tracked, looping. The
 * text is duplicated so the loop is seamless; screen readers get it once.
 * Stops moving when the student prefers reduced motion.
 */
export function Marquee({ items }: { items: string[] }) {
  const row = items.join("  ✦  ") + "  ✦  ";
  // The Slush marquee is carbon black in both themes, and uppercase by design.
  // 21st-review-disable-next-line design-hardcoded-color -- fixed brand band, same in light and dark
  return (
    <div className="overflow-hidden border-y border-line bg-[#000] py-2.5 text-white">
      <p className="sr-only">{items.join(". ")}</p>
      <div aria-hidden="true" className="flex w-max animate-[marquee_40s_linear_infinite] whitespace-nowrap text-xs font-bold uppercase tracking-[0.032em] motion-reduce:animate-none">
        <span className="pr-0">{row.repeat(4)}</span>
        <span>{row.repeat(4)}</span>
      </div>
    </div>
  );
}
