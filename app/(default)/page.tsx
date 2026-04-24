import type { Metadata } from "next";

import Cta from "@/components/cta";
import Hero from "@/components/hero-home";
import HomeFeatures from "@/components/home-features";
import HomeStory from "@/components/home-story";

export const metadata: Metadata = {
  title: "Smart Diet Planner | Weekly home meals, check ins, streaks",
  description:
    "Goal first 7 day meal list for Indian style home cooking, daily check ins, streaks, and a simple board. Made for real money and time. General wellness, not a doctor plan.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeFeatures />
      <HomeStory />
      <Cta />
    </>
  );
}
