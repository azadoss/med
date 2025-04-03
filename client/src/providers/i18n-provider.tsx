'use client';

import React, { ReactNode, useEffect } from 'react'; // Explicitly import React
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

// No longer needs locale prop
interface I18nProviderProps {
  children: ReactNode;
}

export default function I18nProvider({ children }: I18nProviderProps) {
  // Remove useEffect related to locale prop

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
