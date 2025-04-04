import { cn } from "@/lib/utils";
import {
  ArrowRight,
  FileSearch,
  Globe,
  Hourglass,
  PiggyBank,
  Scale,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useTranslation } from "react-i18next"; // Re-import useTranslation
import { useModalStore } from "@/store/zustand";

export function HeroSection() {
  const { t } = useTranslation(); // Use the hook again

  const { openModal } = useModalStore();

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-background/80">
      <div className="container px-4 md:px-6 flex flex-col items-center max-w-6xl mx-auto">
        {/* <Link
          href={"/dashboard"}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "px-4 py-2 mb-4 rounded-full hidden md:flex"
          )}
        >
          <span className="mr-3 hidden md:block">
            <Sparkles className="size-3.5" />
          </span>
          Introducing
        </Link> */}
        <div className="text-center mb-1 w-full">
          {/* Apply translation to title */}
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 mb-4">
            {t("hero_title")}
          </h1>
          {/* Apply translation to subtitle */}
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            {t("hero_subtitle")}
          </p>
          {/* TODO: Translate buttons and features if needed */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-1">
            {/* Revert button text - needs translation keys added first */}
            <Button
              className="inline-flex items-center justify-center text-lg rounded-full py-7 px-10"
              size={"lg"}
              onClick={() => openModal("connectAccountModal")}
            >
              {t("get_started")}
              {/* <ArrowRight className="ml-2 size-5" /> */}
            </Button>
            {/* <Button
              className="inline-flex items-center justify-center text-lg"
              size={"lg"}
              variant={"outline"}
            >
              {t("learn_more")}
              <Globe className="ml-2 size-5" />
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
