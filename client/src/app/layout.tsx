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


// export const metadata: Metadata = {
//   title: "Medical Data Analysis",
//   description: "Analyze your mediclal results easily.",
// };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      default: "Anamnes AI | Advanced Medical Data Analysis",
      template: "%s | Anamnes AI"
    },
    description: "AI-powered medical data analysis platform providing instant insights for healthcare professionals and patients. HIPAA compliant, multi-language support.",
    keywords: ["medical AI", "health analysis", "diagnostic tool", "medical data processing"],
    alternates: {
      canonical: "https://anamnesai.com",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://anamnesai.com",
      siteName: "MediScan AI",
      images: [{
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      }]
    },
    verification: {
      google: "your-google-verification-code",
    }
  };
}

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
