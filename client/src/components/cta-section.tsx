// components/cta-section.tsx
"use client";
import { useModalStore } from "@/store/zustand";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export function CtaSection() {
  const { t}  = useTranslation('CTA');
  const { openModal } = useModalStore();
  
  return (
    <section id="cta" className="py-20 bg-[#0088FF] text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-8">{t('cta_section.title')}</h2>
        <p className="text-xl mb-12">{t('cta_section.description')}</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#0088FF] px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
          onClick={() => openModal("connectAccountModal")}
        >
          {t('cta_section.cta_button')}
        </motion.button>
        <p className="mt-12">{t('hero.risk_reversal')}</p>
      </motion.div>
    </section>
  );
}