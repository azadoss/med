// components/footer.tsx
"use client";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Button } from "@/components/ui/button"; // Assuming Button is from shadcn/ui
// Removed unused 'cn' import: import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  // Footer link structure - looks good!
  const footerLinks = [
    {
      title: t("footer.product.title", "Product"), // Added default values
      links: [
        { label: t("footer.product.features", "Features"), href: "/features" },
        { label: t("footer.product.pricing", "Pricing"), href: "/pricing" },
        { label: t("footer.product.how_it_works", "How it works"), href: "/docs" },
      ],
    },
    {
      title: t("footer.company.title", "Company"),
      links: [
        { label: t("footer.company.about", "About Us"), href: "/about" },
        { label: t("footer.company.blog", "Blog"), href: "/blog" },
        { label: t("footer.company.careers", "Support"), href: "/support" },
      ],
    },
    {
      title: t("footer.legal.title", "Legal"),
      links: [
        { label: t("footer.legal.privacy", "Privacy Policy"), href: "/privacy" },
        { label: t("footer.legal.terms", "Terms of Service"), href: "/terms" },
        { label: t("footer.legal.complience", "Complience"), href: "/security" },
      ],
    },
  ];

  return (
    <footer className="border-t bg-sky-100/30 dark:bg-gray-900/30"> {/* Adjusted background color for theme flexibility */}
      <div className="container mx-auto px-6 md:px-14 py-12 grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12"> {/* Changed to 5 cols for better spacing */}

        {/* Branding Column */}
        <div className="md:col-span-2 space-y-4"> {/* Increased span for branding */}
          <Link href="/" className="inline-flex items-center gap-2 group">
            {/* === TODO: Replace with your actual Logo component or img tag === */}
            {/* <svg
              className="h-8 w-8 text-sky-600 group-hover:animate-pulse"
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
            </svg> */}
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
              {t("footer.brand", "Anamnes")} {/* Use app_name from i18n */}
            </span>
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {t("footer.tagline", "Transforming medical data into actionable insights.")}
          </p>
          {/* CTA Column - Removed as per grid change, can be added back if needed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }} // Adjust delay if re-added
          viewport={{ once: true }}
          className="md:col-span-1 space-y-4" // Adjust span if re-added
        >
          {/* <h3 className="text-sm text-muted-foreground text-gray-700 dark:text-gray-300 tracking-wider mt-6">{t("footer.stay_updated", "Stay Updated")}</h3> */}
          <form className="flex flex-col sm:flex-row w-2/4 gap-2">
            <label htmlFor="footer-email" className="sr-only">{t("footer.enter_email", "Enter your email")}</label>
            <input
              id="footer-email"
              type="email"
              placeholder={t("footer.enter_email", "Enter your email")}
              aria-label={t("footer.enter_email", "Enter your email")} // Accessibility improvement
              className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            <Button
              type="submit" // Added type="submit"
              variant="default" // Use shadcn variants if desired
              className="bg-gray-900 hover:bg-gray-700 text-white px-4 py-2" // Example styling
            >
              {t("footer.subscribe", "Subscribe")}
            </Button>
          </form>
          {/* <p className="text-xs text-gray-500 dark:text-gray-500">{t("footer.newsletter_privacy", "No spam, unsubscribe anytime.")}</p> */}
        </motion.div>
       
        </div>

        {/* Links Columns */}
        {footerLinks.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }} // Stagger animation
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">{section.title}</h3>
            <ul className="space-y-2">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-sky-600 dark:text-gray-400 dark:hover:text-sky-400 hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* CTA Column - Removed as per grid change, can be added back if needed */}
        {/*
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }} // Adjust delay if re-added
          viewport={{ once: true }}
          className="md:col-span-1 space-y-4" // Adjust span if re-added
        >
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">{t("footer.stay_updated", "Stay Updated")}</h3>
          <form className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="footer-email" className="sr-only">{t("footer.enter_email", "Enter your email")}</label>
            <input
              id="footer-email"
              type="email"
              placeholder={t("footer.enter_email", "Enter your email")}
              aria-label={t("footer.enter_email", "Enter your email")} // Accessibility improvement
              className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            <Button
              type="submit" // Added type="submit"
              variant="default" // Use shadcn variants if desired
              className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2" // Example styling
            >
              {t("footer.subscribe", "Subscribe")}
            </Button>
          </form>
          <p className="text-xs text-gray-500 dark:text-gray-500">{t("footer.newsletter_privacy", "No spam, unsubscribe anytime.")}</p>
        </motion.div>
        */}
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-4 py-6 border-t border-gray-200 dark:border-gray-700 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {currentYear} {t("app_name", "Anamnes AI")}. {t("footer.all_rights_reserved", "All rights reserved.")}
        </p>
      </div>
    </footer>
  );
}
