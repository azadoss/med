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
    <div className="container mx-auto px-4 py-16 bg-gradient-to-b from-background to-background/80">
      {/* Apply translation to title */}
      <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-center">
        {t("pricing_title")}
      </h2>
      {/* TODO: Translate this paragraph */}
      <p className="text-lg text-muted-foreground mt-4 text-center max-w-3xl mx-auto">
        Select the perfect plan for your needs. Upgrade anytime to unlock
        premium features and support.
      </p>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <PricingCard
          title="Basic"
          description="For comprehensive document analysis"
          price="Free"
          period="/lifetime"
          features={[
            "Advanced document analysis",
            "Unlimited projects",
            "Chat with your document",
            "10+ concerns with severity levels",
            "10+ reassurances with impact levels",
            "Comprehensive document summary",
            "Improvement recommendations",
            "Key findings identification",
            "Legal consistency assessment",
            "Negotiation points",
            "Document duration analysis",
            "Termination conditions summary",
            "Compensation structure breakdown",
            "Performance metrics identification",
            "Intellectual property finding summary",
          ]}
          buttonText="Upgrade"
          onButtonClick={handleUpgrade}
        />
        <PricingCard
          title="Premium"
          description="For comprehensive document analysis"
          price="$100"
          highlight
          period="/lifetime"
          features={[
            "Advanced document analysis",
            "Unlimited projects",
            "Chat with your document",
            "10+ concerns with severity levels",
            "10+ reassurances with impact levels",
            "Comprehensive document summary",
            "Improvement recommendations",
            "Key findings identification",
            "Legal consistency assessment",
            "Negotiation points",
            "Document duration analysis",
            "Termination conditions summary",
            "Compensation structure breakdown",
            "Performance metrics identification",
            "Intellectual property finding summary",
          ]}
          buttonText="Upgrade"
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
        <p className="text-5xl font-extrabold mb-6">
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
