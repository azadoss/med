// lib/i18n.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

const supportedLngs = ["en", "es", "ru", "kk"];
const defaultLng = "en";

// Only initialize fully on the client side where window is defined
if (typeof window !== 'undefined') {
  i18n
    .use(HttpApi) // Use HttpApi only on client
    .use(LanguageDetector) // Use Detector only on client
    .use(initReactI18next)
    .init({
      debug: process.env.NODE_ENV === "development",
      fallbackLng: defaultLng,
      supportedLngs,
      ns: ["translation"],
      defaultNS: "translation",
      fallbackNS: "translation",
      interpolation: {
        escapeValue: false,
      },
      backend: {
        loadPath: '/locales/{{lng}}/{{ns}}.json', // Correct path for client fetch
      },
      detection: {
        order: ["cookie", "localStorage", "navigator"],
        lookupCookie: "i18next",
        lookupLocalStorage: "i18nextLng",
        caches: ["localStorage", "cookie"],
      },
      react: {
        useSuspense: false, // Keep false if not using Suspense for i18n
      },
      // Important: ensure initialization happens only once
      // initImmediate: false // Might prevent issues if called multiple times, test if needed
    });
} else {
   // Minimal server-side init *without* browser-specific backends/detectors
   // This allows importing i18n on the server without crashing, but won't load translations via HTTP
   i18n
    .use(initReactI18next)
    .init({
        debug: process.env.NODE_ENV === "development",
        fallbackLng: defaultLng,
        supportedLngs,
        lng: defaultLng, // Provide a default lang for SSR context
        ns: ["translation"],
        defaultNS: "translation",
        fallbackNS: "translation",
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
        // DO NOT include HttpApi, LanguageDetector, backend, or detection here
    });
}

export default i18n;