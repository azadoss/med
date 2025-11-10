"use client"; // Make it a Client Component again

import { CtaSection } from "@/components/cta-section";
import { FAQSection } from "@/components/faq-section";
import { FeaturesSection } from "@/components/features-section";
import {Footer} from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { PricingSection } from "@/components/pricing-section";
import TestimonialsSection from "@/components/testimonials-section";
import GoogleAnalytics from "@/providers/google-analytics";

export default function Home() {
  return (
    <>
      <GoogleAnalytics />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CtaSection />
      <Footer />
      {/* Add any other sections you want here */}
    </>
  );
}
