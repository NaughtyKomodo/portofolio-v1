import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Signature } from "@/components/ui/Signature";

import { siteConfig } from "@/data/portfolio-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"]
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  adjustFontFallback: false
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abidfaizsaladin.com'),
  alternates: {
    canonical: '/',
  },
  title: siteConfig.metadata.title,
  description: siteConfig.metadata.description,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="relative">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://s3.us-west-004.backblazeb2.com" />
      </head>
      <body className={`${inter.variable} ${newsreader.variable} font-sans bg-[#f4f4f0] antialiased relative`}>
        {/* Cinematic Grain Overlay */}
        <div
          className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-multiply"
          style={{ backgroundImage: `url(${siteConfig.assets.noiseBg})` }}
        ></div>

        <Signature />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
