import { cn } from "@/lib/utils";

/*
 * Stickers, in the Slush style: flat shapes filled with one palette colour,
 * a 1px black outline, a slight rotation, overlapping the headline next to
 * them. All original drawings, themed on studying. Purely decorative, so
 * hidden from screen readers.
 */
export type StickerKind = "star" | "bolt" | "pencil" | "book" | "atom" | "flask" | "check" | "rocket" | "coin" | "bulb" | "clock" | "brain";

const FILL: Record<string, string> = {
  blue: "#4da2ff",
  mint: "#55db9c",
  lavender: "#e9ccff",
  ember: "#fb4903",
  sun: "#ffd731",
  violet: "#5c4ade",
  white: "#ffffff",
};

function Shape({ kind, fill }: { kind: StickerKind; fill: string }) {
  const s = { fill, stroke: "#000", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const line = { fill: "none", stroke: "#000", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind) {
    case "star":
      return <path {...s} d="M32 4l7.6 17.4L58 23.3 44 36l4 18.6L32 45l-16 9.6L20 36 6 23.3l18.4-1.9z" />;
    case "bolt":
      return <path {...s} d="M36 4L12 36h16l-6 24 30-36H35z" />;
    case "pencil":
      return (
        <>
          <path {...s} d="M12 44L42 14l8 8-30 30-11 3z" />
          <path {...line} d="M38 18l8 8M12 44l8 8" />
        </>
      );
    case "book":
      return (
        <>
          <path {...s} d="M8 14c8-3 16-3 24 2 8-5 16-5 24-2v36c-8-3-16-3-24 2-8-5-16-5-24-2z" />
          <path {...line} d="M32 16v36" />
        </>
      );
    case "atom":
      return (
        <>
          <circle {...s} cx="32" cy="32" r="26" />
          <ellipse {...line} cx="32" cy="32" rx="20" ry="8" />
          <ellipse {...line} cx="32" cy="32" rx="20" ry="8" transform="rotate(60 32 32)" />
          <ellipse {...line} cx="32" cy="32" rx="20" ry="8" transform="rotate(-60 32 32)" />
          <circle cx="32" cy="32" r="3.5" fill="#000" />
        </>
      );
    case "flask":
      return (
        <>
          <path {...s} d="M25 6h14M27 6v16L10 50a5 5 0 004 8h36a5 5 0 004-8L37 22V6" />
          <path {...line} d="M17 40h30" />
        </>
      );
    case "check":
      return (
        <>
          <circle {...s} cx="32" cy="32" r="26" />
          <path {...line} strokeWidth={4} d="M20 33l8 8 16-18" />
        </>
      );
    case "rocket":
      return (
        <>
          <path {...s} d="M32 4c10 8 14 20 10 36H22C18 24 22 12 32 4z" />
          <path {...s} d="M22 36l-8 12 9-2M42 36l8 12-9-2M27 44l5 12 5-12" />
          <circle cx="32" cy="22" r="5" fill="#fff" stroke="#000" strokeWidth={2} />
        </>
      );
    case "coin":
      return (
        <>
          <circle {...s} cx="32" cy="32" r="26" />
          <circle {...line} cx="32" cy="32" r="18" />
          <path {...line} strokeWidth={3} d="M32 22v20M26 27h12M26 37h12" />
        </>
      );
    case "bulb":
      return (
        <>
          <path {...s} d="M32 6a18 18 0 00-10 33v7h20v-7A18 18 0 0032 6z" />
          <path {...line} d="M24 52h16M27 58h10" />
        </>
      );
    case "clock":
      return (
        <>
          <circle {...s} cx="32" cy="32" r="26" />
          <path {...line} strokeWidth={3} d="M32 18v15l9 6" />
        </>
      );
    case "brain":
      return (
        <>
          <path {...s} d="M30 10c-8-4-18 2-17 10-7 3-8 14-1 18-2 9 7 16 15 12 1 3 3 4 3 4V10zM34 10c8-4 18 2 17 10 7 3 8 14 1 18 2 9-7 16-15 12-1 3-3 4-3 4V10z" />
        </>
      );
  }
}

export function Sticker({
  kind,
  color = "sun",
  size = 64,
  rotate = 0,
  className,
}: {
  kind: StickerKind;
  color?: keyof typeof FILL;
  size?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0 overflow-visible", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <Shape kind={kind} fill={FILL[color]} />
    </svg>
  );
}

/** Three overlapping stickers to sit beside a display headline. */
export function StickerCluster({
  stickers,
  className,
}: {
  stickers: [StickerKind, keyof typeof FILL][];
  className?: string;
}) {
  const layout = [
    { size: 72, rotate: -12, cls: "" },
    { size: 56, rotate: 14, cls: "-ml-4 mt-8" },
    { size: 48, rotate: -6, cls: "-ml-3 -mt-2" },
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none flex items-start", className)}>
      {stickers.slice(0, 3).map(([k, c], i) => (
        <Sticker key={i} kind={k} color={c} size={layout[i].size} rotate={layout[i].rotate} className={layout[i].cls} />
      ))}
    </div>
  );
}
