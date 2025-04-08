import type { Metadata } from "next";
import { generateMetadata as generateMetadataFromProvider } from "@/providers/metadata-provider";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { Header } from "@/components/header";
import { ReactQueryProvider } from "@/providers/tanstack/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/providers/modals/modal-providers";
import I18nProvider from "@/providers/i18n-provider";
import ClientOnly from "@/components/shared/client-only";

import "./globals.css";
import { StructuredData } from "@/components/shared/structured-data";
import { LanguageAlternates } from "@/components/shared/language-alternates";
import { MetadataSync } from "@/components/shared/metadata-sync";
import GoogleAnalytics from "@/providers/google-analytics"; // Re-add import

// Load fonts
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export async function generateMetadata(): Promise<Metadata> {
  return await generateMetadataFromProvider();
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookies = headers().get("cookie") || "";
  const langCookie = cookies
    .split(";")
    .find((c) => c.trim().startsWith("i18next="));
  const lang = langCookie ? langCookie.split("=")[1] : "en";

  return (
    <html lang={lang}>
      <head>
        <LanguageAlternates />
        <StructuredData />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider>
          <ClientOnly>
            <ReactQueryProvider>
              <Header />
              <ModalProvider>
                {children}
                <MetadataSync />
              </ModalProvider>
              <Toaster />
            </ReactQueryProvider>
          </ClientOnly>
        </I18nProvider>
        {/* Place Google Analytics script here for optimal loading */}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
