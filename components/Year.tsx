"use client";

import { useSyncExternalStore } from "react";

const now = () => new Date().toLocaleDateString("en-US", { timeZone: "America/New_York", year: "numeric" });

/** This year, by the visitor's calendar: pages are built ahead of time, so a year written at build would be last year's from January 1. */
export default function Year({ built }: { built: string }) {
  return useSyncExternalStore(() => () => {}, now, () => built);
}
