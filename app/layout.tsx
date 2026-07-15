import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Signature } from "@/components/ui/Signature";

import { siteConfig } from "@/data/portfolio-data";

export const metadata: Metadata = {
  metadataBase: new URL('https://abidfaizsaladin.com'),
  alternates: {
    canonical: 'https://abidfaizsaladin.com',
  },
  title: {
    default: "Abid Faiz Saladin | Backend & Infrastructure Portfolio",
    template: "%s | Abid Faiz Saladin"
  },
  description: siteConfig.metadata.description,
  keywords: [
    "Abid Faiz Saladin",
    "abidfaizsaladin",
    "Abid Faiz",
    "Abid Saladin",
    "Backend Developer",
    "Infrastructure Engineer",
    "Portfolio Backend",
    "Software Engineer Indonesia"
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Abid Faiz Saladin | Backend & Infrastructure Portfolio",
    description: siteConfig.metadata.description,
    url: "https://abidfaizsaladin.com",
    siteName: "Abid Faiz Saladin",
    locale: "id_ID",
    type: "website",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://abidfaizsaladin.com/#person",
                  "name": "Abid Faiz Saladin",
                  "url": "https://abidfaizsaladin.com",
                  "sameAs": [
                    "https://www.linkedin.com/in/abidfaizsaladin"
                  ],
                  "jobTitle": "Backend & Infrastructure Engineer",
                  "description": "Abid Faiz Saladin fokus membangun infrastruktur digital yang aman, reliabel, dan transparan bagi masa depan.",
                  "knowsAbout": ["Software Engineering", "Backend Development", "System Architecture", "Cloud Computing", "CI/CD", "Cyber Security"]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://abidfaizsaladin.com/#website",
                  "url": "https://abidfaizsaladin.com",
                  "name": "Abid Faiz Saladin",
                  "description": "Portofolio profesional Abid Faiz Saladin di bidang keamanan siber dan sistem rekayasa perangkat lunak.",
                  "publisher": {
                    "@id": "https://abidfaizsaladin.com/#person"
                  }
                },
                {
                  "@type": "ItemList",
                  "name": "Navigation Menu",
                  "description": "Menu navigasi utama portofolio Abid Faiz Saladin",
                  "itemListElement": [
                    {
                      "@type": "SiteNavigationElement",
                      "position": 1,
                      "name": "Tentang",
                      "description": "Biografi, latar belakang, dan keahlian Abid Faiz Saladin",
                      "url": "https://abidfaizsaladin.com/tentang"
                    },
                    {
                      "@type": "SiteNavigationElement",
                      "position": 2,
                      "name": "Proyek",
                      "description": "Dokumentasi arsip proyek keamanan siber, backend, dan infrastruktur sistem",
                      "url": "https://abidfaizsaladin.com/proyek"
                    }
                  ]
                }
              ]
            })
          }}
        />
      </head>
      <body 
        className="font-sans bg-[#F9F9F7] text-[#111111] antialiased relative min-h-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23111111' fill-opacity='0.04' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E")`
        }}
      >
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

