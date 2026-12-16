"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sticker } from "@/components/ui/stickers";

/** Something broke while showing this page. Say so plainly and offer a way out. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-5 rounded-hero border border-line bg-band-lavender p-8 sm:p-12">
      <Sticker kind="bolt" color="ember" size={72} rotate={-10} />
      <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] lowercase">this page didn't load.</h1>
      <p className="max-w-lg text-ink-soft">Your progress is safe: it's saved on this device. Try loading the page again, or go back to your dashboard.</p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button asChild variant="secondary">
          <Link href="/">Go to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
