import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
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
  title: "Perk City | The Local Marketing Superpower",
  description:
    "Perk City turns local business social content into a city guide that drives foot traffic. Give your local businesses the attention they deserve.",
  keywords: [
    "local marketing",
    "city guide",
    "local business",
    "foot traffic",
    "downtown",
    "shop local",
  ],
  authors: [{ name: "Perk City Inc." }],
  openGraph: {
    title: "Perk City | The Local Marketing Superpower",
    description:
      "Turn local business social content into a city guide that drives foot traffic.",
    type: "website",
    locale: "en_US",
    siteName: "Perk City",
  },
  twitter: {
    card: "summary_large_image",
    title: "Perk City | The Local Marketing Superpower",
    description:
      "Turn local business social content into a city guide that drives foot traffic.",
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
      </body>
    </html>
  );
}
