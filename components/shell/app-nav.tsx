"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LibraryBig, Layers, CalendarDays, PenLine, Settings, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchButton } from "@/components/search/search-palette";

/*
 * Navigation. Structure from 21st.dev references "Mobile Navigation Tabs"
 * (@shadcnui-blocks, tabs-08) and "Tab bar" (@xevrion): icon + label on every
 * tab, the active tab shown as a filled pill. Our own tokens and press style.
 * Five tabs maximum on mobile (UI/UX Pro Max: bottom-nav-limit).
 */
export const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/subjects", label: "Subjects", icon: LibraryBig },
  { href: "/review", label: "Review", icon: Layers },
  { href: "/planner", label: "Planner", icon: CalendarDays },
  { href: "/practice", label: "Practice", icon: PenLine },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

/** Sticky sidebar, shown from the lg breakpoint up. */
export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 overflow-hidden flex-col gap-6 border-r border-line bg-surface px-4 py-6 lg:flex">
      <Link href="/" className="block max-w-full overflow-hidden whitespace-nowrap px-3 pt-1 font-display text-[1.375rem] leading-tight">
        GCSE<span className="text-violet">.</span>Learn
      </Link>
      <SearchButton />
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
        {[...NAV, { href: "/tutor", label: "AI tutor", icon: Sparkles }].map(({ href, label, icon: Icon }) => {
          const on = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-3 rounded-full border px-4 font-sans font-semibold transition-colors",
                on ? "border-line bg-ink text-paper shadow-press-sm" : "border-transparent text-ink-soft hover:bg-surface-2 hover:text-ink",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/settings"
        aria-current={isActive(pathname, "/settings") ? "page" : undefined}
        className={cn(
          "flex h-12 items-center gap-3 rounded-full border px-4 font-sans font-semibold",
          isActive(pathname, "/settings") ? "border-line bg-ink text-paper" : "border-transparent text-ink-soft hover:bg-surface-2 hover:text-ink",
        )}
      >
        <Settings className="size-5" aria-hidden="true" />
        Settings
      </Link>
    </aside>
  );
}

/** Top bar on phones and tablets: logo and settings. */
export function MobileHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper px-4 lg:hidden">
      <Link href="/" className="whitespace-nowrap font-display text-[1.25rem] leading-tight">
        GCSE<span className="text-violet">.</span>Learn
      </Link>
      <div className="flex items-center gap-2">
        <SearchButton compact />
        <Link href="/tutor" aria-label="AI tutor" className="grid size-11 place-items-center rounded-full border border-line hover:bg-surface-2">
          <Sparkles className="size-5" aria-hidden="true" />
        </Link>
        <Link href="/settings" aria-label="Settings" className="grid size-11 place-items-center rounded-full border border-line hover:bg-surface-2">
          <Settings className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

/** Bottom tab bar on phones and tablets, clear of the iPhone home indicator. */
export function BottomTabs() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 py-2">
        {NAV.map(({ href, label, icon: Icon }) => {
          const on = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-card text-xs font-semibold"
              >
                <span
                  className={cn(
                    "grid h-8 w-14 place-items-center rounded-full transition-colors",
                    on ? "bg-ink text-paper" : "text-ink-soft",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className={on ? "text-ink" : "text-ink-soft"}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
