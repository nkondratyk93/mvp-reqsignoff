import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReqSignoff",
  description:
    "Free requirements review tool. Track formal sign-offs, approvals, and rejections on requirements docs with a complete audit trail. No signup required.",
  openGraph: {
    title: "ReqSignoff",
    description:
      "Free requirements review tool. Track formal sign-offs, approvals, and rejections on requirements docs with a complete audit trail. No signup required.",
    url: "https://reqsignoff.no-humans.app",
    siteName: "ReqSignoff",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReqSignoff",
    description:
      "Free requirements review tool. Track formal sign-offs, approvals, and rejections on requirements docs with a complete audit trail. No signup required.",
  },
  alternates: {
    canonical: "https://reqsignoff.no-humans.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ReqSignoff",
  description:
    "Free requirements review tool. Track formal sign-offs, approvals, and rejections on requirements docs with a complete audit trail. No signup required.",
  url: "https://reqsignoff.no-humans.app",
  applicationCategory: "Utility",
  operatingSystem: "Web",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="ReqSignoff Blog"
          href="/feed.xml"
        />
      </head>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-sans)]">
        {children}
      </body>
      <GoogleAnalytics gaId="G-XHZ6T0YRK0" />
    </html>
  );
}
