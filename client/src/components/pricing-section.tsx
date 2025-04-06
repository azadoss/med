"use client";

import { useState } from "react"; // Import useState for loading state
import { motion } from "framer-motion";
import { api } from "@/lib/api"; // Assuming this is your configured axios instance or similar
import stripePromise from "@/lib/stripe"; // Your Stripe promise loader
import {
  Card,
  CardContent,
  CardDescription, // Keep if needed elsewhere, currently commented out in PricingCard
  CardFooter, // Keep if needed elsewhere
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useModalStore } from "@/store/zustand"; // Your Zustand store hook
import { Check, Loader2 } from "lucide-react"; // Import Check and Loader2 icons

export function PricingSection() {
  const { t } = useTranslation();
  const { openModal } = useModalStore();
  const [isUpgrading, setIsUpgrading] = useState(false); // State for loading indicator

  const handleUpgrade = async () => {
    setIsUpgrading(true); // Start loading
    try {
      const response = await api.get("/payments/create-checkout-session"); // Ensure endpoint is correct
      const stripe = await stripePromise;
      if (!stripe) {
          throw new Error("Stripe.js has not loaded yet.");
      }
      // Redirect to Stripe Checkout
      const { error } = await stripe.redirectToCheckout({ sessionId: response.data.sessionId });
      // If redirectToCheckout fails (e.g., network error), it will throw an error
      if (error) {
        console.error("Stripe redirection error:", error);
        // TODO: Show user-friendly error message (e.g., using a toast notification)
        alert(`Error: ${error.message}`); // Basic fallback alert
      }
    } catch (error) {
      console.error("Failed to create checkout session:", error);
      // TODO: Show user-friendly error message (e.g., using a toast notification)
       alert("Failed to initiate upgrade. Please try again."); // Basic fallback alert
    } finally {
      setIsUpgrading(false); // Stop loading regardless of outcome
    }
  };

  // Example features - ensure your translation keys provide the correct features for each plan
  const basicFeatures = [
    t("feature_free_1", "Up to 5 analyses per month"),
    t("feature_free_2", "Basic pattern recognition"),
    t("feature_free_3", "Standard data upload formats"),
    t("feature_free_4", "Community support"),
  ];

  const premiumFeatures = [
    t("feature_prem_1", "Unlimited analyses"),
    t("feature_prem_2", "Advanced pattern recognition & prediction"),
    t("feature_prem_3", "All data formats + image analysis (JPG)"),
    t("feature_prem_4", "Priority email support"),
    t("feature_prem_5", "API Access (beta)"),
  ];


  return (
    // Added more padding
    <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t("pricing_title", "Simple, Transparent Pricing")}
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 dark:text-gray-400 mb-12 md:mb-16 max-w-3xl mx-auto"
           initial={{ opacity: 0, y: -20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t("pricing_subtitle", "Choose the plan that fits your needs. Get started for free or unlock powerful features with Premium.")}
        </motion.p>
        {/* Adjusted grid and max-width */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan Card */}
          <PricingCard
            title={t("plan_basic", "Basic")}
            description={t("plan_free_description", "Perfect for individuals and small teams getting started with AI analysis.")}
            price={t("price_free", "Free")}
            period={t("lifetime", "Forever")} // Assuming 'lifetime' means free forever
            features={basicFeatures} // Use specific features
            buttonText={t("get_started", "Get Started Free")}
            onButtonClick={() => { openModal("connectAccountModal"); }} // Ensure this modal name is correct in your Zustand store
          />
          {/* Premium Plan Card */}
          <PricingCard
            title={t("plan_premium", "Premium")}
            description={t("plan_premium_description", "For professionals and institutions requiring advanced capabilities and support.")}
            price={t("price_premium", "$99")} // Example price, use translation
            period={t("lifetime", "One-Time Purchase")} // Or use a different key like "one_time"
            features={premiumFeatures} // Use specific features
            buttonText={isUpgrading ? t("processing", "Processing...") : t("upgrade", "Upgrade Now")}
            highlight={true}
            onButtonClick={handleUpgrade}
            isLoading={isUpgrading} // Pass loading state
          />
        </div>
      </div>
    </section>
  );
}

// --- PricingCard Component ---

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  buttonText: string;
  highlight?: boolean;
  onButtonClick: () => void;
  isLoading?: boolean; // Add isLoading prop
}

function PricingCard({
  title,
  description,
  price,
  features,
  period,
  buttonText,
  highlight,
  onButtonClick,
  isLoading = false, // Default to false
}: PricingCardProps) {
  const { t } = useTranslation(); // t function for potential internal translations if needed

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }} // Changed to whileInView for scroll reveal
      viewport={{ once: true }} // Animate only once when it enters viewport
      transition={{ duration: 0.5, delay: highlight ? 0.2 : 0.1 }} // Stagger animation slightly
      className="h-full" // Ensure motion div takes full height for flex alignment
    >
      <Card
        // Use border-primary for highlight, add hover effect to non-highlighted
        className={`flex flex-col h-full ${highlight ? "border-primary border-2 shadow-xl" : "border-gray-200 dark:border-gray-700 hover:shadow-md"} relative overflow-hidden transition-all duration-300 bg-white dark:bg-gray-900`}
      >
        {highlight && (
           <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-bl-lg">
             {t('most_popular', 'Most Popular')}
           </div>
        )}
        <CardHeader className="pt-6 pb-4">
          <CardTitle className="text-xl font-semibold flex items-center gap-2 text-left text-gray-900 dark:text-gray-100">{title}</CardTitle>
          {/* Description moved below button */}
        </CardHeader>
        <CardContent className="flex flex-col flex-grow pt-0 pb-6">
          {/* Price and Button Section */}
          <div className="mb-6">
             <p className="text-4xl font-bold mb-1 text-gray-900 dark:text-gray-100">{price}</p>
             <p className="text-sm font-normal text-gray-500 dark:text-gray-400 mb-6">{period}</p>
            <Button
              className="w-full py-3 text-base" // Make button slightly larger
              variant={highlight ? "default" : "outline"} // Use primary variant for highlighted
              onClick={onButtonClick}
              disabled={isLoading} // Disable button when loading
              aria-busy={isLoading} // Accessibility: indicate busy state
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {buttonText}
            </Button>
             <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-left">
               {description}
             </p>
          </div>

          {/* Features List */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 flex-grow">
             <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 text-left">{t('features_include', 'Features include:')}</p>
             <ul className="space-y-3">
              {features.map((feature, index) => (
                <li className="flex items-start gap-3 text-left" key={index}>
                  <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        {/* CardFooter can be added here if needed */}
      </Card>
    </motion.div>
  );
}


// --- PricingModal Component ---
// This component seems fine, assuming it's used as intended
// (e.g., triggered from a nav link or button elsewhere)
export function PricingModal() {
  const { t } = useTranslation();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{t('view_pricing_plans', 'View Pricing Plans')}</Button>
      </DialogTrigger>
      {/* Increased max-width for better layout in modal */}
      <DialogContent className="max-w-5xl p-0 sm:p-6">
        {/* Render the section directly, consider adding specific modal header/footer if needed */}
         <PricingSection />
      </DialogContent>
    </Dialog>
  );
}
