import type { Metadata } from "next";

import OnboardingClient from "./OnboardingClient";

export const metadata: Metadata = {
  title: "Onboarding — Smart Diet Planner",
  description: "Tell us about your goals and routine.",
};

export default function OnboardingPage() {
  return <OnboardingClient />;
}
