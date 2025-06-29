import type { Metadata } from 'next';
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { LatestWorksSection } from "@/components/sections/LatestWorksSection";
import { PriceCalculator } from "@/components/sections/PriceCalculator";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import TestimonialsSection from '@/components/sections/home/TestimonialsSection';
import { LatestPostSection } from "@/components/sections/home/LatestPostSection";

export const metadata: Metadata = {
  description: "Your one-stop partner for transformative tech solutions in Ethiopia. Nexovate Solution offers expert web design, app development, SEO optimization, and digital marketing services to elevate your brand.",
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <LatestWorksSection />
      <TestimonialsSection />
      <LatestPostSection />
      <PriceCalculator />
    </>
  );
}
