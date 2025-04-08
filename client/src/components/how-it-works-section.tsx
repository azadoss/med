"use client";
import { motion } from "framer-motion";
import { FileText, FileUp, ScanSearch } from "lucide-react";
import { useTranslation } from "react-i18next"; // Re-import useTranslation

export function HowItWorksSection() {
  const { t } = useTranslation(); // Use the hook again

  const steps = [
    {
      title: t("how_it_works.step1.title"),
      description: t("how_it_works.step1.description"),
      icon: FileUp,
    },
    {
        title: t("how_it_works.step2.title"),
        description: t("how_it_works.step2.description"),
        icon: ScanSearch,
      },
    {
        title: t("how_it_works.step3.title"),
        description: t("how_it_works.step3.description"),
      icon: FileText,
    },
  ];
  return (
    <section id="how-it-works" className="py-12 md:py-20 lg:py-32  mt-6">
      <div className="container px-4 md:px-6 flex flex-col items-center max-w-6xl mx-auto">
        <div className="text-center w-full">
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {t('how_it_works.title')}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <motion.div
                key={step.title}
                className="p-6 border rounded-lg shadow hover:shadow-lg transition"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="p-6 flex flex-col items-center text-center">
                  <div className="size-14 rounded-full bg-blue-50 text-black border-2 border-[#0088FF] flex items-center justify-center mb-4">
                    <step.icon className="text-[#0088FF]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
