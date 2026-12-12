"use client";
import Hero from "../components/hero";
import WhyJoin from "@/components/why-join";
import AboutUs from "@/components/aboutus";
import Services from "@/components/services";
import LatestEvents from "@/components/latestEvents";
import MessageFaculty from "@/components/messageFaculty";
import AchievementSlider from "@/components/achievementSlider";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center">
      <Hero />
      <LatestEvents />
      <AboutUs />
      <AchievementSlider />
      <Services />
      <MessageFaculty />
      <WhyJoin />
    </main>
  );
}
