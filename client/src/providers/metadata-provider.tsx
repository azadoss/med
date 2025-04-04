// app/providers/metadata-provider.tsx
import { headers } from "next/headers";
import { Metadata } from "next";

type Translations = {
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = headers();
  const queryString = headersList.get('x-invoke-query') || '';
  const langParam = queryString.includes('lang=') 
    ? new URLSearchParams(queryString).get('lang')
    : null;

  const cookies = headers().get('cookie') || '';
  const lang = langParam || cookies.match(/(?:^|; )i18next=([^;]*)/)?.[1] || 'en';

  const translations: Translations = await import(
    `../../public/locales/${lang}/translation.json`
  );

  return {
    title: {
      default: translations.seo?.title || "Anamnes AI | Advanced Medical Data Analysis",
      template: "%s | Anamnes AI"
    },
    description: translations.seo?.description || "AI-powered medical data analysis platform providing instant insights for healthcare professionals and patients. HIPAA compliant, multi-language support.",
    keywords: translations.seo?.keywords || ["medical AI", "health analysis", "diagnostic tool", "medical data processing"],
    alternates: {
      canonical: "https://anamnesai.com",
    },
    openGraph: {
      title: translations.seo?.title || "Anamnes AI",
      description: translations.seo?.description || "AI-powered medical data analysis platform",
      type: "website",
      locale: lang === 'ru' ? 'ru_RU' : lang === 'kk' ? 'kk_KZ' : lang === 'es' ? 'es_ES' : 'en_US',
      url: "https://anamnesai.com",
      siteName: "Anamnes AI",
      images: [{
        url: "https://anamnesai.com/og-image.jpg",
        width: 1200,
        height: 630,
      }]
    },
    verification: {
      google: "your-google-verification-code",
    }
  };
}