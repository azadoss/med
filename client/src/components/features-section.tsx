// components/features-section.tsx
"use client";
import { motion } from "framer-motion";
import { t } from "i18next";

export function FeaturesSection() {
//   const t = useTranslation('Features');
  
  const features = [
    { title: t('feature1.title'), description: t('feature1.desc') },
    { title: t('feature2.title'), description: t('feature2.desc') },
    { title: t('feature3.title'), description: t('feature3.desc') },
  ];

  return (
 
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Our Features
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-2">Advanced Analytics</h3>
            <p>
              Utilize deep learning and data analytics to unlock insights hidden in your medical data.
            </p>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-2">Real-Time Monitoring</h3>
            <p>
              Track and analyze real-time data with a responsive dashboard and interactive visualizations.
            </p>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-2">Seamless Integration</h3>
            <p>
              Integrate easily with existing medical systems and workflows, ensuring a smooth transition.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}