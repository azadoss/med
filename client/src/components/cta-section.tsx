// components/cta-section.tsx
"use client";
import { motion } from "framer-motion";
import { t } from "i18next";

export function CtaSection() {
//   const t = useTranslations('CTA');
  
  return (
    <section className="py-20 bg-[#0088FF] text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-8">{t('heading')}</h2>
        <p className="text-xl mb-12">{t('subheading')}</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#0088FF] px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
        >
          {t('button')}
        </motion.button>
      </motion.div>
    </section>
  );
}