import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
const display = Bricolage_Grotesque({
  variable: "--font-display",
  axes: ["opsz", "wdth"],
  subsets: ["latin"],
  display: "swap",
});
const body = Instrument_Sans({
  variable: "--font-body",
  style: ["normal", "italic"],
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
});
const title = "Perk City | Your city, live.";
const description =
  "A local guide that updates itself from what businesses already share. Maps, stories, search, events and deals, with no extra work for your chamber, city or business owners.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.perk.city"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Perk City",
    url: "/",
    images: [
      {
        url: "/showcase/share.jpg",
        width: 1200,
        height: 630,
        alt: "Your city, live. A living local guide for your community, powered by Perk City.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/showcase/share.jpg"],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
