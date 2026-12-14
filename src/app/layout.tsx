import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/ui/Preloader";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { BackToTop } from "@/components/ui/BackToTop";
import { site } from "@/data/site";
import { localBusinessJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "XYZ GYM — Premium Fitness Centre in Springfield",
    template: "%s — XYZ GYM",
  },
  description:
    "XYZ GYM is a 4.8-rated fitness centre in Springfield, Illinois. Strength, conditioning, functional training and more. Built to be stronger.",
  applicationName: site.name,
  keywords: [
    "XYZ GYM",
    "gym in Springfield",
    "fitness centre Springfield",
    "gym Illinois",
    "gym downtown Springfield",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "XYZ GYM — Built To Be Stronger",
    description:
      "A premium fitness centre in Springfield, Illinois. 4.8★ from 520 Google reviews.",
  },
  twitter: {
    card: "summary_large_image",
    title: "XYZ GYM — Built To Be Stronger",
    description: "A premium fitness centre in Springfield, Illinois.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-ink text-fg antialiased">
        <script
          type="application/ld+json"
          // Verified business information only.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <Preloader />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <BackToTop />
      </body>
    </html>
  );
}
