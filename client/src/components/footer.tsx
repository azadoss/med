// components/footer.tsx
"use client";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: t("footer.product"),
      links: [
        { label: t("features"), href: "/features" },
        { label: t("pricing"), href: "/pricing" },
        { label: t("api"), href: "/docs" },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("about"), href: "/about" },
        { label: t("blog"), href: "/blog" },
        { label: t("careers"), href: "/careers" },
      ],
    },
    {
      title: t("footer.legal"),
      links: [
        { label: t("privacy"), href: "/privacy" },
        { label: t("terms"), href: "/terms" },
        { label: t("security"), href: "/security" },
      ],
    },
  ];

  return (
    <footer className="border-t bg-[#9CCAFD]/10">
      <div className="container px-14 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Branding Column */}
        <div className="md:col-span-1 space-y-4">
          <Link href="/" className="flex items-center gap-2">
            {/* Replace with your logo */}
            <span className="text-xl font-bold">{t("app_name")}</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            {t("footer.tagline")}
          </p>
        </div>

        {/* Links Columns */}
        {footerLinks.map((section, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold">{section.title}</h3>
            <ul className="space-y-2">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0088FF] hover:underline hover:text-[#0066CC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* CTA Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-1 space-y-4"
        >
          <h3 className="text-sm font-semibold">{t("footer.stay_updated")}</h3>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder={t("footer.enter_email")}
              className="flex-1 rounded-md border px-3 py-2 text-sm"
            />
            <Button
              variant="default"
              className="bg-[#9CCAFD] hover:bg-[#0088FF] text-white border-[#0088FF]"
            >
              {t("footer.subscribe")}
            </Button>
          </form>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="container px-4 py-6 border-t text-center text-sm text-muted-foreground">
        © {currentYear} MediScan AI. {t("footer.all_rights_reserved")}
      </div>
    </footer>
  );
}