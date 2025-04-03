"use client"; // Make it a Client Component again

import { HeroSection } from "@/components/hero-section";
import { PricingSection } from "@/components/pricing-section";
// Restore imports needed for client-side logic if handleUpgrade is used
// import { Button } from "@/components/ui/button";
// import { api } from "@/lib/api";
// import stripePromise from "@/lib/stripe";

// Page no longer receives locale param
export default function Home() {

  // Restore handleUpgrade logic if needed
  // const handleUpgrade = async () => {
  //   try {
  //     const response = await api.get("/payments/create-checkout-session");
  //     const stripe = await stripePromise;
  //     await stripe?.redirectToCheckout({
  //       sessionId: response.data.sessionId,
  //     });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  // Restore button if handleUpgrade is used
  // return (
  //   <Button onClick={handleUpgrade}>Upgrade</Button>
  // );

  return (
    <>
      <HeroSection />
      <PricingSection />
    </>
  );
}
