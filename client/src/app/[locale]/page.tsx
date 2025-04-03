// Remove "use client" - this is now a Server Component
// import { Button } from "@/components/ui/button"; // Button logic might need moving if used
// import { api } from "@/lib/api"; // API calls need to be handled differently in Server Components or moved to Client Components
// import stripePromise from "@/lib/stripe"; // Stripe logic needs moving to Client Component

import { HeroSection } from "@/components/hero-section";
import { PricingSection } from "@/components/pricing-section";

export default function Home({ params: { locale } }: { params: { locale: string } }) {

  return (
    <>
      <HeroSection />
      <PricingSection />
    </>
  );
}
