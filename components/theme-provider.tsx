"use client";

import { ThemeProvider as NextThemes } from "next-themes";

/** Light / dark / system, stored by next-themes and applied as data-theme on <html>. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}
