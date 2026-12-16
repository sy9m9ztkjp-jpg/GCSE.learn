"use client";

import { useEffect } from "react";
import { recordVisit } from "@/lib/progress";

/** Invisible: records that this topic was opened, for "Continue where you left off". */
export function TopicVisit(props: { topicKey: string; title: string; subject: string; href: string }) {
  useEffect(() => {
    recordVisit({ key: props.topicKey, title: props.title, subject: props.subject, href: props.href });
  }, [props.topicKey, props.title, props.subject, props.href]);
  return null;
}
