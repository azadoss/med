// components/shared/client-title-sync.tsx
"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function MetadataSync() {
  const { t } = useTranslation();
  
  useEffect(() => {
    document.title = t('seo.title');
  }, [t]);

  return null;
}