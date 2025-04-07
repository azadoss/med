import { Button } from "./ui/button";
import { useTranslation } from "react-i18next"; // Re-import useTranslation
import { useModalStore } from "@/store/zustand";

export function HeroSection() {
  const { t } = useTranslation(); // Use the hook again
  const { openModal } = useModalStore();

  return (
    <section className="w-full py-12 md:py-18 lg:py-24 bg-gradient-to-b from-background to-background/80"
    style={{
      backgroundImage: "url('/assets/hero-bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
    >
      <div className="container px-4 md:px-6 flex flex-col items-center max-w-6xl mx-auto">
        <div className="text-center mb-1 w-full">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 mb-4">
            {/* {t("hero_title")} */}
            {t('hero.headline')}
          </h1>
          <p className="text-xl mb-12 max-w-3xl mx-auto">
            {t("hero.subheadline")}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-1">
            <Button
              className="inline-flex items-center justify-center text-lg rounded-full py-7 px-10"
              size={"lg"}
              onClick={() => openModal("connectAccountModal")}
            >
              {t('hero.cta_button')}
            </Button>
          </div>
          <p className="mt-8 text-muted-foreground ">{t('hero.risk_reversal')}</p>
        </div>
        {/* TODO: Hero Image or Animation */}
      </div>
    </section>
  );
}
