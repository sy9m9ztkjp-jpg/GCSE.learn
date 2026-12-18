import type { Metadata, Viewport } from "next";
import { Bowlby_One, Figtree, Lexend } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Splash } from "@/components/shell/splash";
import "./globals.css";

/*
 * Fonts follow the Slush style: a heavy display face for headlines only
 * (Bowlby One, a listed fallback for Lateral) and a clean grotesk for
 * everything else (Figtree, standing in for Aeonik Pro). Lexend is the
 * dyslexia-friendly option. next/font self-hosts them, so there is no layout shift.
 */
const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-bowlby", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-figtree", display: "swap" });
const lexend = Lexend({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-lexend", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Dot.Learn", template: "%s · Dot.Learn" },
  description: "Free GCSE and A-level revision: notes, thousands of exam-style questions, flashcards, past papers, XP and a revision planner.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

// Applies the saved font choice before first paint, so the text never jumps.
// Also marks returning students (set up already) so the public landing page
// never flashes before their dashboard appears.
const fontScript = `try{var f=JSON.parse(localStorage.getItem("gcse-learn:v1:font-pref"));if(f==="dyslexic")document.documentElement.dataset.font="dyslexic";var p=JSON.parse(localStorage.getItem("gcse-learn:v1:profile"));if(p&&p.onboarded&&p.username&&p.school)document.documentElement.dataset.setup="1"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${bowlby.variable} ${figtree.variable} ${lexend.variable}`}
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
        <ThemeProvider>
          <Splash />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
