import type { Metadata } from "next";
import { Instrument_Serif, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
const display = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});
const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});
const title = "Perk City | Your city, live.";
const description =
  "Turn the content businesses already share into a living local guide. Interactive maps, editorial stories, smart search, events and community photos, presented by your chamber or destination.";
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
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
