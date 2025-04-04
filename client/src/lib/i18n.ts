import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

const supportedLngs = ["en", "ru", "kk"];
const defaultLng = "en";

i18n
  .use(HttpApi)
  .use(LanguageDetector)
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
      loadPath: '/locales/{{lng}}/{{ns}}.json', // Path to translation files in the public directory
    },
    detection: {
      order: ["cookie", "localStorage", "navigator"],
      lookupCookie: "i18next",
      lookupLocalStorage: "i18nextLng",
      caches: ["localStorage", "cookie"],
      // cookieMinutes: 60 * 24 * 7,
    },
    /** Ensure resources are not reloaded on every component mount */
    react: {
      useSuspense: false,
    },
  });

export default i18n;