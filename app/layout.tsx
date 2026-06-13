import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import CookieConsent from "@/components/CookieConsent";
import { RESTAURANT, SITE_URL } from "@/lib/constants";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT.name} — ${RESTAURANT.tagline}`,
    template: `%s | ${RESTAURANT.name}`,
  },
  description:
    "Zaiga Restaurant serves bold Indian, Chinese, and burger cuisine under one roof. Reserve your table and explore our vibrant multi-cuisine menu.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "restaurant",
    "Indian food",
    "Chinese food",
    "burgers",
    "London restaurant",
    "multi-cuisine",
    "Zaiga",
  ],
  authors: [{ name: RESTAURANT.name }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: RESTAURANT.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-saffron focus:px-4 focus:py-2 focus:text-warm-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingActions />
        <CookieConsent />
      </body>
    </html>
  );
}
