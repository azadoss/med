"use client";

import { useEffect } from "react";

export function StructuredData() {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Tech Organization",
      "name": "Anamnes AI",
      "description": "AI-powered medical data analysis platform",
      "availableLanguage": ["en", "es", "ru", "kk"],
      "url": "https://anamnesai.com",
      "logo": "https://anamnesai.com/logo.png",
      "image": "https://anamnesai.com/og-image.jpg",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}