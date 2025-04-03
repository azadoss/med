import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { ReactQueryProvider } from "@/providers/tanstack/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/providers/modals/modal-providers";
import I18nProvider from "@/providers/i18n-provider";
// Remove server hook and TFunction imports
import "../globals.css"; // Import global styles here

// Load fonts here as they were in the original root layout
const geistSans = localFont({
  src: "../fonts/GeistVF.woff", // Adjust path relative to this file
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff", // Adjust path relative to this file
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Define supported locales for static generation
export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'kk' }];
}

// Metadata can potentially be localized here if needed, or keep generic
export const metadata: Metadata = {
  title: "Medical Analysis",
  description: "Analyze your test results easily.",
};

// Layout is not async anymore
export default function LocaleLayout({
  children,
  params: { locale }, // Receive locale from URL segment
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // No need to load translations here
  return (
    // Set the lang attribute dynamically based on the locale
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Wrap everything with the I18nProvider */}
        <I18nProvider>
          {/* Include other providers */}
          <ReactQueryProvider>
            {/* Header gets locale via context */}
            <Header />
            <ModalProvider>{children}</ModalProvider>
            <Toaster />
          </ReactQueryProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
