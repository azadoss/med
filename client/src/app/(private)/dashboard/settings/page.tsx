"use client";

import Settings from "@/components/dashboard/settings";
import { useTranslation } from "react-i18next"; // Import useTranslation

// Page no longer receives locale param
export default function SettingsPage() {
  const { t } = useTranslation(); // Get translation function

  return (
    <div>
      {/* Use translation key for the title */}
      <h1 className="text-3xl font-bold mb-4">{t("settings")}</h1>
      <Settings />
    </div>
  );
}
