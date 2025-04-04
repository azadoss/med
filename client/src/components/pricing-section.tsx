"use client";

import { motion } from "framer-motion";
import { api } from "@/lib/api";
import stripePromise from "@/lib/stripe";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useModalStore } from "@/store/zustand";

export function PricingSection() {
  const { t } = useTranslation();
  
  const { openModal } = useModalStore();

  const handleUpgrade = async () => {
    try {
      const response = await api.get("/payments/create-checkout-session");
      const stripe = await stripePromise;
      await stripe?.redirectToCheckout({ sessionId: response.data.sessionId });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section id="pricing" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-3xl font-bold mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {t("pricing_title")}
        </motion.h2>
        <p className="text-lg text-muted-foreground mb-4 max-w-3xl mx-auto">
          {t("pricing_subtitle")}
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-[800px] mx-auto">
          <PricingCard
            title={t("plan_basic")}
            description={t("plan_free_description")}
            price={t("price_free")}
            period={t("lifetime")}
            features={[t("feature_1"), t("feature_2"), t("feature_3"), t("feature_4")]}
            buttonText={t("get_started")}
            onButtonClick={() => {openModal("connectAccountModal")}}
          />
          <PricingCard
            title={t("plan_premium")}
            description={t("plan_premium_description")}
            price={t("price_premium")}
            period={t("lifetime")}
            features={[t("feature_1"), t("feature_2"), t("feature_3"), t("feature_4")]}
            buttonText={t("upgrade")}
            highlight={true}
            onButtonClick={handleUpgrade}
          />
        </div>
      </div>
    </section>
  );
}

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  buttonText: string;
  highlight?: boolean;
  onButtonClick: () => void;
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
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      // whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)" }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={`flex flex-col max-w-5xl ${highlight ? "border-[#0088FF] shadow-lg" : "hover:shadow-sm"} relative overflow-hidden transition-all duration-300`}
      >
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2 text-left">{title}</CardTitle>
          {/* <CardDescription className="text-left">{description}</CardDescription> */}
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex flex-col items-start mb-6">
            <p className="text-4xl font-bold mb-8">{price}
            <span className="text-base font-normal text-muted-foreground"> {period}</span></p>
            <Button
              className="w-full"
              variant={highlight ? "default" : "outline"}
              onClick={onButtonClick}
            >
              {buttonText}
            </Button>
            <p className="text-sm text-muted-foreground mt-8">
              {description}
            </p>
          </div>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li className="flex items-center gap-2" key={index}>
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function PricingModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">View Pricing</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl mx-auto">
        <PricingSection />
      </DialogContent>
    </Dialog>
  );
}
