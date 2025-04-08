"use client";

import Script from "next/script";

export default function GoogleAnalytics() {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  // Only load GA in production and if the ID is set
  if (process.env.NODE_ENV !== "production" || !gaMeasurementId) {
    return null;
  }

  return (
    <>
      {/* Load the gtag.js library */}
      <Script
        strategy="afterInteractive" // Load after page is interactive
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
      />
      {/* Initialize dataLayer and configure gtag */}
      <Script
        id="google-analytics"
        strategy="afterInteractive" // Load after page is interactive
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaMeasurementId}', {
              page_path: window.location.pathname, // Optional: Send page views manually if needed later
            });
          `,
        }}
      />
    </>
  );
}
