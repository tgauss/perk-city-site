import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perk City | Put Your City Promotions on Autopilot",
  description:
    "Perk City does 95% of the daily work by turning what businesses already post into an always-up-to-date guide that answers 'What should I do?' anytime.",
  keywords: [
    "local discovery",
    "city guide",
    "local business",
    "chamber of commerce",
    "DMO",
    "main street",
    "shop local",
    "passport program",
  ],
  authors: [{ name: "Perk City Inc." }],
  metadataBase: new URL("https://perkcity.com"),
  openGraph: {
    title: "Perk City | Put Your City Promotions on Autopilot",
    description:
      "95% autopilot. Turn what businesses already post into an always-on guide for locals and visitors.",
    type: "website",
    locale: "en_US",
    siteName: "Perk City",
    images: [
      {
        url: "https://res.cloudinary.com/basis/image/upload/v1771008671/Perk%20City/Perk-City-Email-Hero.jpg",
        width: 1200,
        height: 630,
        alt: "Perk City - Your always-on local discovery platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perk City | Put Your City Promotions on Autopilot",
    description:
      "95% autopilot. Turn what businesses already post into an always-on guide for locals and visitors.",
    images: ["https://res.cloudinary.com/basis/image/upload/v1771008671/Perk%20City/Perk-City-Email-Hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
