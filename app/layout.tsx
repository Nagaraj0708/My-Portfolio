import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#03171e" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Nagaraj K — Front-End Developer | Angular & TypeScript",
    template: "%s | Nagaraj K",
  },
  description: siteConfig.description,
  keywords: [
    "Nagaraj K",
    "Front-End Developer",
    "Angular Developer",
    "TypeScript",
    "UI Engineering",
    ".NET Integration",
    "ASP.NET Core",
    "Chennai",
    "India",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Nagaraj K — Front-End Developer | Angular & TypeScript",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Nagaraj K — Front-End Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagaraj K — Front-End Developer | Angular & TypeScript",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
    knowsAbout: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "ASP.NET Core",
      ".NET Web API",
      "C#",
      "SQL Server",
      "Azure DevOps",
    ],
  };

  return (
    <html
      lang="en"
      className={monaSans.variable}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
