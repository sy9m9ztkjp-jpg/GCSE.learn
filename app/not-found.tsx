import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StickerCluster } from "@/components/ui/stickers";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <StickerCluster stickers={[["bulb", "sun"], ["star", "blue"], ["pencil", "lavender"]]} />
      <h1 className="text-[clamp(3rem,10vw,7rem)] lowercase">page not found.</h1>
      <p className="max-w-lg text-lg text-ink-soft">That link doesn't go anywhere. Search for a topic, or head back to your dashboard.</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Go to dashboard</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/subjects">Browse subjects</Link>
        </Button>
      </div>
    </main>
  );
}
