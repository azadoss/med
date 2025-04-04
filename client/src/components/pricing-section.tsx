import { api } from "@/lib/api";
import stripePromise from "@/lib/stripe";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next"; // Re-import useTranslation

export function PricingSection() {
  const { t } = useTranslation(); // Use the hook again

  const handleUpgrade = async () => {
    try {
      const response = await api.get("/payments/create-checkout-session");
      const stripe = await stripePromise;
      await stripe?.redirectToCheckout({
        sessionId: response.data.sessionId,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto px-2 bg-gradient-to-b from-background to-background/80">
      {/* Apply translation to title */}
      <h2 className="text-3xl font-bold tracking-tight sm:text-2xl text-center">
        {t("pricing_title")}
      </h2>
      {/* TODO: Translate this paragraph */}
      <p className="text-lg text-muted-foreground mb-3 text-center max-w-3xl mx-auto">
        Upgrade anytime to unlock premium features.
      </p>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <PricingCard
          title={t("plan_basic")}
          description={t("plan_free_description")}
          price={t("price_free")}
          period={t("lifetime")}
          features={[
            "Advanced document analysis",
            "Unlimited projects",
            "Chat with your document",
            "10+ concerns with severity levels",
            "10+ reassurances with impact levels",
            "Comprehensive document summary",
            "Improvement recommendations",
            "Key findings identification",
          ]}
          buttonText={t("upgrade")}
          onButtonClick={handleUpgrade}
        />
        <PricingCard
          title={t("plan_premium")}
          description={t("plan_premium_description")}
          price={t("price_premium")}
          period={t("lifetime")}
          features={[
            "Advanced document analysis",
            "Unlimited projects",
            "Chat with your document",
            "10+ concerns with severity levels",
            "10+ reassurances with impact levels",
            "Comprehensive document summary",
            "Improvement recommendations",
            "Key findings identification",
          ]}
          buttonText={t("upgrade")}
          highlight={true}
          onButtonClick={handleUpgrade}
        />
      </div>
    </div>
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
    <Card
      className={`flex flex-col ${
        highlight ? "border-primary shadow-lg" : ""
      } relative overflow-hidden transition-all duration-300`}
    >
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-3xl font-extrabold mb-6">
          {price}
          <span className="text-base font-normal text-muted-foreground">
            {period}
          </span>
        </p>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li className="flex items-center gap-2" key={index}>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={highlight ? "default" : "outline"}
          onClick={onButtonClick}
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
