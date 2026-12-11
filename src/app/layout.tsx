import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat-loaded",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-loaded",
  weight: ["400", "500"],
  style: ["italic", "normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.conference.url),
  title: {
    default: site.seo.title,
    template: `%s — ${site.conference.shortName}`,
  },
  description: site.seo.description,
  applicationName: site.conference.shortName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.conference.url,
    siteName: site.conference.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: {
    // Production should be indexable after organiser approval.
    // Preview/staging is governed by robots.txt + x-robots-tag headers.
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#081A34",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-MY"
      className={`${montserrat.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="surface-navy-field">{children}</body>
    </html>
  );
}
