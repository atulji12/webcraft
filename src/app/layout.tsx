import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WEBCRAFT } from "@/data/webcraft";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${WEBCRAFT.name} | Websites, Ads, Social Media & Digital Growth`,
  description:
    "WebCraft by Atul — premium web development, Google Ads, Meta Ads, Instagram management, Google Business Profile optimization, and SEO services. Explore 12+ live client websites.",
  keywords: [
    "WebCraft by Atul",
    "Web Developer India",
    "Digital Marketing Agency",
    "Google Ads Management",
    "Meta Ads",
    "Instagram Management",
    "Google Business Profile Optimization",
    "SEO Services",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: `${WEBCRAFT.name} | Build Your Brand. Grow Your Business. Go Digital.`,
    description: WEBCRAFT.tagline,
    url: WEBCRAFT.websiteUrl,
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
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-[#05070e] text-[#f4f7ff] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
