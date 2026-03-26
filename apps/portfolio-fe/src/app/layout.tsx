import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/* ===================================================================
   ABID ROOT LAYOUT
   Server component — loads optimised font via next/font and injects
   the CSS variable used by globals.css body rule.
   =================================================================== */

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL as string),
  title: {
    default: "Abid Faiz Saladin — Software Engineer & Architecture",
    template: "%s | Abid Faiz Saladin",
  },
  description:
    "Portfolio of Abid Faiz Saladin — Software Engineer specializing in backend architecture, cybersecurity research, IoT, and interactive data visualizations. Based in Indonesia.",
  keywords: [
    "Abid Faiz Saladin",
    "Abid Faiz",
    "Software Engineer",
    "Backend Developer",
    "Cybersecurity",
    "Data Visualization",
    "IoT Developer",
    "Universitas Brawijaya",
    "Indonesia",
  ],
  authors: [{ name: "Abid Faiz Saladin", url: process.env.NEXT_PUBLIC_SITE_URL as string }],
  creator: "Abid Faiz Saladin",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_SITE_URL as string,
    title: "Abid Faiz Saladin — Software Engineer",
    description: "Portfolio of Abid Faiz Saladin — Software Engineer specializing in backend architecture, cybersecurity research, and interactive data visualizations.",
    siteName: "Abid Faiz Saladin Portfolio",
    images: [
      {
        url: "/logo.svg", // This will be resolved against metadataBase
        width: 1200,
        height: 630,
        alt: "Abid Faiz Saladin Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abid Faiz Saladin — Software Engineer",
    description: "Portfolio of Abid Faiz Saladin — Software Engineer specializing in backend architecture, cybersecurity.",
    images: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL as string,
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function AbidRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="antialiased">
        {/* Comprehensive JSON-LD structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${process.env.NEXT_PUBLIC_SITE_URL as string}/#person`,
                  "name": "Abid Faiz Saladin",
                  "url": process.env.NEXT_PUBLIC_SITE_URL as string,
                  "image": `${process.env.NEXT_PUBLIC_SITE_URL as string}/logo.svg`,
                  "jobTitle": "Software Engineer",
                  "alumniOf": {
                    "@type": "CollegeOrUniversity",
                    "name": "Universitas Brawijaya"
                  },
                  "sameAs": [
                    "https://www.linkedin.com/in/abidfaizsaladin",
                    "https://github.com/abidfaizsaladin"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": `${process.env.NEXT_PUBLIC_SITE_URL as string}/#website`,
                  "url": process.env.NEXT_PUBLIC_SITE_URL as string,
                  "name": "Abid Faiz Saladin Portfolio",
                  "publisher": {
                    "@id": `${process.env.NEXT_PUBLIC_SITE_URL as string}/#person`
                  }
                }
              ]
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}

