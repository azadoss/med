"use client"; // Make it a Client Component again

import { CtaSection } from "@/components/cta-section";
import { FeaturesSection } from "@/components/features-section";
import {Footer} from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { PricingSection } from "@/components/pricing-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
      {/* Add any other sections you want here */}
    </>
  );
}
