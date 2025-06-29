import type { Metadata } from "next";
import { VisionMissionSection } from "@/components/sections/about/VisionMissionSection";
import { OurExpertiseSection } from "@/components/sections/about/OurExpertiseSection";
import { OurTeamSection } from "@/components/sections/about/OurTeamSection";
// We'll create these components next:
// import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
// import { OurApproachSection } from "@/components/sections/about/OurApproachSection"; // Or similar

export const metadata: Metadata = {
  title: "About Us - Nexovate Solution",
  description: "Learn more about Nexovate Solution, our mission, vision, team, and the leadership driving our success.",
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white py-20 px-4 text-center shadow-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Nexovate Solution</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300">
          Discover our journey, values, and the passionate team driving innovation in Ethiopia's tech landscape.
        </p>
      </div>

      <VisionMissionSection />
      <OurExpertiseSection />
      <OurTeamSection />

      {/* Potential future sections:
      <OurValuesSection />
      <OurHistorySection />
      <CallToActionSection /> 
      */}
    </>
  );
}
