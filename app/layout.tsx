import type { Metadata } from "next";
import { Poppins, Geist } from "next/font/google";
import Script from "next/script";
import { cn } from "@/utils";

import { siteThemeScript } from "@/lib/site-theme";

import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
})

const baseUrl = "https://www.unityalgo.com"

export const metadata: Metadata = {
  'metadataBase': new URL(baseUrl),
  'title': {
    'default': "AlgoSuite ERP Software | Sales, Stock and Accounting | UnityAlgo",
    'template': "%s | UnityAlgo",
  },
  'description': "AlgoSuite is a cloud ERP from UnityAlgo. Run sales, inventory, purchasing, accounting and people records on one connected system.",
  'keywords': ["ERP", "ERP Software", "AlgoSuite", "Cloud ERP", "Inventory Management", "Accounting Software", "POS Software", "ERP Pakistan", "Karachi", "UnityAlgo"],
  'authors': [{ name: "UnityAlgo Team" }],
  'creator': "UnityAlgo",
  'publisher': "UnityAlgo",
  'formatDetection': {
    email: false,
    address: false,
    telephone: false,
  },
  'openGraph': {
    'type': "website",
    'locale': "en_US",
    'url': baseUrl,
    'siteName': "UnityAlgo",
    'title': "AlgoSuite ERP Software | Sales, Stock and Accounting | UnityAlgo",
    'description': "AlgoSuite is a cloud ERP from UnityAlgo. Run sales, inventory, purchasing, accounting and people records on one connected system.",
    'images': [
      {
        'url': "https://www.unityalgo.com/logo.png",
        'alt': "UnityAlgo - Empowering Business",
      },
    ],
  },
  'twitter': {
    'card': "summary_large_image",
    'title': "AlgoSuite ERP Software | Sales, Stock and Accounting | UnityAlgo",
    'description': "Cloud ERP for sales, stock and accounting.",
    'images': ["https://www.unityalgo.com/logo.png"],
  },

  'robots': {
    'index': true,
    'follow': true,
    'googleBot': {
      'index': true,
      'follow': true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "UnityAlgo",
  "url": baseUrl,
  "logo": `${baseUrl}/logo.png`,
  "sameAs": [
    "https://www.facebook.com/people/UnityAlgo/61583797718151/",
    "https://www.linkedin.com/company/unityalgo/",
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+92-370-2457703",
    "contactType": "customer service",
    "areaServed": "Global"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: siteThemeScript }} />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(geist.className, poppins.variable, geist.variable, "antialiased bg-background text-foreground")}>
        {children}
      </body>
    </html>
  );
}