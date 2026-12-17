import type { BoardId } from "@/lib/types";

/** One topic on one board. Safe to pass to client components. */
export interface TopicIndexItem {
  key: string; // "subject/board/topic"
  subject: string;
  board: BoardId;
  topic: string;
  title: string;
  href: string;
  group?: import("./types").TextGroup;
}
