import { headers } from "next/dist/client/components/headers";

// components/shared/language-alternates.tsx
export function LanguageAlternates() {
  const headersList = headers();
  const pathname = headersList.get('x-invoke-path') || '/';
  const cookies = headersList.get('cookie') || '';
  
  // Get current language from cookie
  const lang = cookies.match(/(?:^|; )i18next=([^;]*)/)?.[1] || 'en';

  return (
    <>
      <link rel="alternate" hrefLang="x-default" href={`https://anamnesai.com${pathname}`} />
      <link rel="alternate" hrefLang="en" href={`https://anamnesai.com${pathname}?lang=en`} />
      <link rel="alternate" hrefLang="es" href={`https://anamnesai.com${pathname}?lang=es`} />
      <link rel="alternate" hrefLang="ru" href={`https://anamnesai.com${pathname}?lang=ru`} />
      <link rel="alternate" hrefLang="kk" href={`https://anamnesai.com${pathname}?lang=kk`} />
      <meta property="og:locale" content={lang === 'ru' ? 'ru_RU' : lang === 'kk' ? 'kk_KZ' : lang === 'es' ? 'es_ES' : 'en_US'} />
    </>
  );
}