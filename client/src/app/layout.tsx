import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { ReactQueryProvider } from "@/providers/tanstack/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/providers/modals/modal-providers";
import I18nProvider from "@/providers/i18n-provider";
import ClientOnly from "@/components/shared/client-only"; // Import ClientOnly
import "./globals.css";

// Load fonts here
const geistSans = localFont({
  src: "./fonts/GeistVF.woff", // Adjust path relative to this file
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff", // Adjust path relative to this file
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Remove generateStaticParams
// export async function generateStaticParams() {
//   return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'kk' }];
// }

export const metadata: Metadata = {
  title: "Contract Analysis",
  description: "Analyze your contracts easily.",
};

// RootLayout no longer receives locale param
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No need to load translations here
  return (
    // Set lang to default 'en', i18n provider will handle updates if needed
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Wrap everything with the I18nProvider */}
        <I18nProvider>
          {/* Wrap main content in ClientOnly */}
          <ClientOnly>
            <ReactQueryProvider>
              <Header />
              <ModalProvider>{children}</ModalProvider>
              <Toaster />
            </ReactQueryProvider>
          </ClientOnly>
        </I18nProvider>
      </body>
    </html>
  );
}
