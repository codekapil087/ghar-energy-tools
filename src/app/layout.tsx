import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f5132"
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ghar Energy Tools",
    title: "Ghar Energy Tools — Make every unit count",
    description:
      "Private, practical home-energy calculators for Indian households."
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghar Energy Tools",
    description: "Free home-energy calculators made for India."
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
    <html lang="en-IN">
      <body>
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
