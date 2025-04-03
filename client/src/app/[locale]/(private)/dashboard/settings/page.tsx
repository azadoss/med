"use client";

import Settings from "@/components/dashboard/settings";
import { useTranslation } from "react-i18next"; // Import useTranslation

// This page now receives locale params
export default function SettingsPage({ params }: { params: { locale: string } }) {
  const { t } = useTranslation(); // Get translation function

  return (
    <div>
      {/* Use translation key for the title */}
      <h1 className="text-3xl font-bold mb-4">{t("settings")}</h1>
      <Settings />
    </div>
  );
}
