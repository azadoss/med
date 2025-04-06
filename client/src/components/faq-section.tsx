"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export function FAQSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: t("faq.item1.question"),
      answer: t("faq.item1.answer"),
    },
    {
      question: t("faq.item2.question", "Is my data secure?"),
      answer: t("faq.item2.answer"),
    },
    {
      question: t("faq.item3.question"),
      answer: t("faq.item3.answer"),
    },
    {
      question: t(
        "faq.item4.question",
      ),
      answer: t("faq.item4.answer"),
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-18 lg:py-24">
      <div className="container px-4 md:px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          {t("faq.title", "Frequently Asked Questions")}
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" overflow-hidden bg-white"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full p-4 md:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-opacity-75"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3 className="text-md md:text-lg font-medium text-gray-900">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-sky-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? "max-h-96 mt-4" : "max-h-0 mt-0"
                }`}
              >
                <p className="text-sm md:text-base text-gray-600 px-4 md:px-5 pb-4 md:pb-5">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
