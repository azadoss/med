// components/features-section.tsx
"use client";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export function FeaturesSection() {
  const { t } = useTranslation('Features');
  
  const features = [
    { title: t('feature1.title'), description: t('feature1.desc') },
    { title: t('feature2.title'), description: t('feature2.desc') },
    { title: t('feature3.title'), description: t('feature3.desc') },
  ];

  return (
 
    <section id="features" className="sm:py-12 md:py-24 lg:py-32 mt-6">
      <div className="container px-4 md:px-6 flex flex-col items-center max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {t('features.title')}
        </motion.h2>
        <p className="text-xl mb-12 max-w-3xl mx-auto">{t('features.description')}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4">{t('features.item1.title')}</h3>
            <p>
            {t('features.item1.text')}
            </p>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-2">{t('features.item2.title')}</h3>
            <p>
            {t('features.item2.text')}
            </p>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-2">{t('features.item3.title')}</h3>
            <p>
            {t('features.item3.text')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}