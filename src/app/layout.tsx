import type { Metadata, Viewport } from "next";
import { SITE_TITLE, SITE_URL } from "@lib/metadata";
import Script from "next/script";
import { SEO_KEYWORDS } from "./constants/seo-keywords";
import "./globals.css";
import { instrumentSerif } from "@lib/fonts";
import NewsletterPopup from "@components/NewsletterPopup";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE_TITLE }],
  creator: SITE_TITLE,
  publisher: SITE_TITLE,
  icons: {
    icon: [
      { url: "/Favicon_16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/Favicon_32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/Optional_192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/Optional_512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/Apple_touch_icon_180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps): React.JSX.Element {
  return (
          <html lang="fr">
            <body className={instrumentSerif.className}>
              {children}
              <NewsletterPopup />
              <Script
                src="/analytics.js"
                data-website-id="cf950c5d-0a94-43e6-8cec-b78ea9d038fa"
                strategy="lazyOnload"
              />
            </body>
          </html>
  );
}
