import type { Metadata, Viewport } from "next";
import { Gabarito, Atkinson_Hyperlegible, Lexend } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

/*
 * Fonts (Frontend Design skill): Gabarito is the one expressive display face —
 * chunky and confident without being cartoonish. Atkinson Hyperlegible was
 * designed by the Braille Institute for legibility, which suits long notes.
 * Lexend is offered as the dyslexia-friendly option in Settings.
 * next/font self-hosts all three, so there is no layout shift or extra request.
 */
const gabarito = Gabarito({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-gabarito", display: "swap" });
const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });
const lexend = Lexend({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-lexend", display: "swap" });

export const metadata: Metadata = {
  title: { default: "GCSE.Learn", template: "%s · GCSE.Learn" },
  description: "Revision notes, flashcards, quizzes, past papers and a revision planner for your GCSEs.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#121024" },
  ],
};

// Applies the saved font choice before first paint, so the text never jumps.
const fontScript = `try{var f=JSON.parse(localStorage.getItem("gcse-learn:v1:font-pref"));if(f==="dyslexic")document.documentElement.dataset.font="dyslexic"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${gabarito.variable} ${atkinson.variable} ${lexend.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: fontScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-volt focus:px-4 focus:py-2 focus:font-bold focus:text-volt-ink"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
