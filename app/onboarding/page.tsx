import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { getSubject, getSubjectSummaries } from "@/lib/content";

export const metadata = { title: "Set up" };

/** Focused setup flow, deliberately without the main navigation. */
export default function OnboardingPage() {
  return (
    <main id="main" className="min-h-dvh px-4 pt-8 sm:px-6 sm:py-12">
      <p className="mx-auto mb-8 max-w-3xl font-display text-2xl leading-none">
        GCSE<span className="text-primary">.</span>Learn
      </p>
      <OnboardingFlow subjects={getSubjectSummaries()} litBoards={getSubject("english-literature")?.boards ?? {}} />
    </main>
  );
}
