"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function TestimonialsSection() {
  const { t } = useTranslation("Features"); // Use the hook again

  const testimonials = [
    {
      attribution: t('trust_builders.testimonial1.attribution'),
      location: t("trust_builders.testimonial1.location"),
      quote: t("trust_builders.testimonial1.quote"),
      image: "/assets/feedback1.jpg",
    },
    {
        attribution: t('trust_builders.testimonial2.attribution'),
        location: t("trust_builders.testimonial2.location"),
        quote: t("trust_builders.testimonial2.quote"),
      image: "/assets/feedback1.jpg",
    },
    {
        attribution: t('trust_builders.testimonial3.attribution'),
        location: t("trust_builders.testimonial3.location"),
        quote: t("trust_builders.testimonial3.quote"),
      image: "/assets/feedback1.jpg",
    },
    {
        attribution: t('trust_builders.testimonial4.attribution'),
        location: t("trust_builders.testimonial4.location"),
        quote: t("trust_builders.testimonial4.quote"),
      image: "/assets/feedback1.jpg",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container px-4 md:px-6 flex flex-col items-center max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("trust_builders.title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => {
            // Adjust spans for a bento box layout.
            // For example, first testimonial is larger; the fourth spans two columns.
            let colSpan = "md:col-span-1";
            let rowSpan = "";
            if (idx === 0) {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-2";
            } else if (idx === 3) {
              colSpan = "md:col-span-2";
            }

            return (
              <motion.div
                key={idx}
                className={`bg-white border rounded-lg p-6 shadow hover:shadow-lg transition-shadow ${colSpan} ${rowSpan}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                
                <p className="text-gray-700">{testimonial.quote}</p>
                <div className="flex items-center gap-4 mt-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.attribution}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.attribution}</p>
                    <p className="text-sm text-gray-500">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
