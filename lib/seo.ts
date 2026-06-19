import type { Metadata } from "next";
import { siteUrl } from "@/lib/utils";

const title = "Shree Masale | Pure Organic Spices, Delivered Worldwide";
const description =
  "Premium organic Indian masale for homes, restaurants, wholesalers, exporters, and food industries. Bulk spices supplier with worldwide delivery.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Shree Masale"
  },
  description,
  keywords: [
    "Organic spices exporter",
    "Organic masala manufacturer",
    "Indian spices supplier",
    "Bulk spices supplier",
    "Premium organic masala",
    "Worldwide spice delivery"
  ],
  authors: [{ name: "Shree Masale" }],
  creator: "Shree Masale",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Shree Masale",
    title,
    description,
    images: [
      {
        url: "/images/og-spices.svg",
        width: 1200,
        height: 630,
        alt: "Bowls of organic Indian spices by Shree Masale"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-spices.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export function pageMetadata(
  pageTitle: string,
  pageDescription: string,
  path: string
): Metadata {
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${pageTitle} | Shree Masale`,
      description: pageDescription,
      url: `${siteUrl}${path}`
    }
  };
}
