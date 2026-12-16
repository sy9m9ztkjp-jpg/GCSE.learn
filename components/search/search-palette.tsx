"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { BookOpen, FileText, Hash, LayoutGrid, LibraryBig, Search } from "lucide-react";
import type { SearchItem } from "@/lib/search-index";
import { cn } from "@/lib/utils";

const ICON = { Pages: LayoutGrid, Subjects: LibraryBig, Topics: BookOpen, Notes: Hash, "Past papers": FileText } as const;
const ORDER: SearchItem["group"][] = ["Pages", "Subjects", "Topics", "Notes", "Past papers"];

/** Opens the search from anywhere (buttons dispatch this event). */
export const openSearch = () => window.dispatchEvent(new Event("gcse:open-search"));

/*
 * Ctrl/Cmd+K search across pages, subjects, topics, note sections and past
 * papers. Layout from 21st.dev "Command Palette" (@ebnsina): grouped
 * results with a key-hint footer. Built on cmdk, which handles fuzzy
 * matching, arrow keys and focus.
 */
export function SearchPalette({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("gcse:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("gcse:open-search", onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Search GCSE.Learn"
      overlayClassName="fixed inset-0 z-50 bg-black/40"
      contentClassName="fixed left-1/2 top-[8vh] z-50 w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-card border border-line bg-surface"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-5 shrink-0" aria-hidden="true" />
        <Command.Input
          placeholder="Search topics, notes, subjects, papers…"
          className="h-14 w-full bg-transparent text-base placeholder:text-ink-soft focus:outline-none focus-visible:shadow-[inset_0_-3px_0_var(--ring)]"
        />
        <kbd className="hidden rounded-full border border-line px-2 py-0.5 text-xs font-bold sm:block">Esc</kbd>
      </div>
      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-8 text-center text-ink-soft">No matches. Try a topic name like "osmosis" or "quadratics".</Command.Empty>
        {ORDER.map((g) => {
          const list = items.filter((i) => i.group === g);
          if (!list.length) return null;
          const Icon = ICON[g];
          return (
            <Command.Group
              key={g}
              heading={g}
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.032em] [&_[cmdk-group-heading]]:text-ink-soft"
            >
              {list.map((i) => (
                <Command.Item
                  key={`${g}-${i.href}-${i.title}`}
                  value={`${i.title} ${i.hint ?? ""} ${i.keywords ?? ""} ${g}`}
                  onSelect={() => go(i.href)}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-3 rounded-input px-3 py-2",
                    "data-[selected=true]:bg-band-sky data-[selected=true]:text-ink",
                  )}
                >
                  <Icon className="size-4 shrink-0 text-ink-soft" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate font-bold">{i.title}</span>
                  {i.hint && <span className="hidden shrink-0 truncate text-sm text-ink-soft sm:block">{i.hint}</span>}
                </Command.Item>
              ))}
            </Command.Group>
          );
        })}
      </Command.List>
      <div className="hidden items-center gap-4 border-t border-line px-4 py-2 text-xs font-bold text-ink-soft sm:flex">
        <span>↑ ↓ to move</span>
        <span>↵ to open</span>
        <span>Esc to close</span>
      </div>
    </Command.Dialog>
  );
}

/** The search trigger used in the sidebar and the mobile header. */
export function SearchButton({ compact = false }: { compact?: boolean }) {
  return (
    <button
      onClick={openSearch}
      aria-label={compact ? "Search" : undefined}
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface font-bold hover:bg-surface-2",
        compact ? "size-11 justify-center" : "h-11 w-full px-4 text-sm",
      )}
    >
      <Search className="size-4" aria-hidden="true" />
      {!compact && (
        <>
          <span className="flex-1 text-left">Search</span>
          <kbd className="rounded-full border border-line px-2 text-xs">Ctrl K</kbd>
        </>
      )}
    </button>
  );
}
