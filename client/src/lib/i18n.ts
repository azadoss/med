import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend'; // Use only HttpApi for now
// Remove ChainedBackend and LocalStorageBackend imports

const supportedLngs = ['en', 'ru', 'kk'];
const defaultLng = 'en';

i18n
  .use(HttpApi) // Use HttpApi backend directly
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass the i18n instance to react-i18next.
  .init({
    debug: process.env.NODE_ENV === 'development',
    fallbackLng: defaultLng,
    supportedLngs,
    ns: ['translation'], // Default namespace
    defaultNS: 'translation',
    fallbackNS: 'translation',
    interpolation: {
      escapeValue: false, // React already safes from xss
    },
    backend: {
      // Configure HttpApi directly
      loadPath: '/locales/{{lng}}/{{ns}}.json' // Path to translation files
    },
    detection: {
      // Order: 1. Previous manual selection (cookie/localStorage), 2. Browser language
      order: ['cookie', 'localStorage', 'navigator'],
      // Keys to look for language in cookie/localStorage
      lookupCookie: 'i18next',
      lookupLocalStorage: 'i18nextLng',
      // Caches detected language in cookie/localStorage
      caches: ['cookie', 'localStorage'],
      cookieMinutes: 60 * 24 * 7, // Cache language preference for 7 days
      // cookieOptions: { path: '/', sameSite: 'strict' } // Optional cookie options
    }
  });

export default i18n;
