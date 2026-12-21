import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://yodhaclub.com";
const title = "Yodha Club | Mahabharata Anime T-Shirts";
const description =
  "Yodha Club brings Mahabharata warriors into anime streetwear. Chapter 01: Krishna, Drona and Narada heavyweight tees. Choose your Yodha and join the first drop.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Yodha Club",
    "Mahabharata anime t-shirt",
    "Krishna anime tee",
    "Drona t-shirt",
    "Narada t-shirt",
    "Indian anime streetwear",
    "heavyweight graphic tee",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Yodha Club",
    type: "website",
    images: [
      {
        url: "/images/yodha-club-logo.webp",
        width: 1400,
        height: 630,
        alt: "Yodha Club logo with tilted gada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/yodha-club-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Yodha Club",
      url: siteUrl,
      logo: `${siteUrl}/images/yodha-club-logo.webp`,
      sameAs: ["https://www.instagram.com/yodhaclub_official"],
    },
    {
      "@type": "WebSite",
      name: "Yodha Club",
      url: siteUrl,
      description,
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink font-body text-cream antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
