import { Sticker } from "@/components/ui/stickers";

/**
 * Between pages: three stickers hop in turn (Slush-style), centred where the
 * page will appear. Static under reduced motion.
 */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="grid min-h-[50vh] place-items-center">
      <div className="flex items-end gap-3">
        {(
          [
            ["star", "sun", "0ms"],
            ["bolt", "blue", "120ms"],
            ["book", "lavender", "240ms"],
          ] as const
        ).map(([k, c, d]) => (
          <span key={k} className="animate-[hop_0.9s_ease-in-out_infinite] motion-reduce:animate-none" style={{ animationDelay: d }}>
            <Sticker kind={k} color={c} size={56} />
          </span>
        ))}
      </div>
    </div>
  );
}
