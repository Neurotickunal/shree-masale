import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { baseMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";

export const metadata: Metadata = baseMetadata;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Shree Masale",
  url: siteUrl,
  logo: `${siteUrl}/images/og-spices.svg`,
  slogan: "Pure Organic Spices, Delivered Worldwide.",
  sameAs: ["https://instagram.com", "https://facebook.com", "https://linkedin.com"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-99999-99999",
    contactType: "sales",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans text-masala-ink antialiased dark:bg-masala-charcoal dark:text-white">
        <Script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
