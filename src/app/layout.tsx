import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PwaRegistration } from "@/components/PwaRegistration";
import { themeInitialisationScript } from "@/lib/ui";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e8" },
    { media: "(prefers-color-scheme: dark)", color: "#071a16" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ghar Energy Tools — Free Home Energy Calculators",
    template: "%s | Ghar Energy Tools"
  },
  description:
    "Free India-first calculators for electricity bills, solar, inverters, batteries, AC running costs, EV charging and geysers.",
  keywords: [
    "electricity bill calculator India",
    "solar calculator India",
    "inverter calculator",
    "battery backup calculator",
    "AC electricity cost"
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ghar Energy Tools",
    title: "Ghar Energy Tools — Make every unit count",
    description:
      "Private, practical home-energy calculators for Indian households.",
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1748,
        height: 910,
        alt: "Ghar Energy Tools with an energy-efficient home, rooftop solar and a household energy dashboard"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghar Energy Tools",
    description: "Free home-energy calculators made for India.",
    images: [`${siteUrl}/og.png`]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ghar Energy Tools"
  },
  formatDetection: {
    telephone: false
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          id="theme-initialisation"
          dangerouslySetInnerHTML={{ __html: themeInitialisationScript }}
        />
      </head>
      <body>
        <PwaRegistration />
        {adsenseClient && (
          <Script
            id="adsense-script"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
          />
        )}
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
