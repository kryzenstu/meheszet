import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

// Prémium klasszikus serif — fejlécekhez
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Modern olvasható sans-serif — szövegtörzsekhez
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aranykaptár Méhészet — Prémium kézműves méz a Bakonyból",
  description:
    "Három generáció kézműves méhészete a Bakony virágairól. Vegyszermentes, lassan érlelt, hidegen pergetett méz 1962 óta. Kovács Bence, Bakonyszentlászló.",
  keywords: ["méhészet", "kézműves méz", "bakony", "vegyszermentes", "akácméz", "hársméz"],
  openGraph: {
    title: "Aranykaptár Méhészet",
    description: "Prémium kézműves méz a Bakonyból — 1962 óta",
    locale: "hu_HU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hu"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-cream text-brown-dark antialiased">
        {children}
      </body>
    </html>
  );
}
