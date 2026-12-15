import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GlimmProvider } from "glimm/next";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";

import { ViewTransitionSync } from "@/components/TransitionLink";
import { dmSans, cooper } from "./fonts";
import { SITE_PROFILE, SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "kohl.design | Product/UX Designer",
  description: "Portfolio of Henrik Kohl, a Product/UX Designer based in Stockholm.",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/notes/feed.xml",
      "application/feed+json": "/notes/feed.json",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_PROFILE.siteName,
    title: "kohl.design | Product/UX Designer",
    description: SITE_PROFILE.summary,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "kohl.design | Product/UX Designer",
    description: SITE_PROFILE.summary,
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "kohl.design",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#01201a",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_PROFILE.name,
      jobTitle: SITE_PROFILE.title,
      url: SITE_URL,
      description: SITE_PROFILE.summary,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Stockholm",
        addressCountry: "SE",
      },
      sameAs: [SITE_PROFILE.links.linkedin, SITE_PROFILE.links.github],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_PROFILE.siteName,
      url: SITE_URL,
      description: SITE_PROFILE.summary,
      author: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${dmSans.className} ${dmSans.variable} ${cooper.variable} antialiased transition-colors duration-300`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <GlimmProvider
            palette={["#011D18", "#005243", "#0B3B31"]}
            sweepMs={1250}
            outroMs={320}
            bandTight={9}
            easing="easeInOutCubic"
          >
            <ViewTransitionSync />
            {children}
            <Toaster />
          </GlimmProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
