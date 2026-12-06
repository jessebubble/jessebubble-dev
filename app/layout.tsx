import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare, GeistPixelGrid, GeistPixelCircle, GeistPixelTriangle, GeistPixelLine } from 'geist/font/pixel';
import "./globals.css";

const siteUrl = "https://jessebubble.dev";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jesse Hernandez — Full-Stack Engineer, San Antonio",
    template: "%s | Jesse Hernandez",
  },
  description:
    "Jesse Hernandez (jessebubble), a full-stack engineer in San Antonio, TX, building the platforms the city's tech community runs on. Founder of DEVSA. Open to full-time roles and contract work.",
  keywords: [
    "jessebubble",
    "Jesse Hernandez",
    "DEVSA",
    "developer",
    "portfolio",
    "San Antonio",
    "software engineer",
    "web developer",
    "full-stack developer",
    "full-stack software engineer",
    "freelance",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Jesse Hernandez", url: siteUrl }],
  creator: "jessebubble",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "jessebubble",
    title: "Jesse Hernandez — Full-Stack Engineer, San Antonio",
    description:
      "Jesse Hernandez (jessebubble), a full-stack engineer in San Antonio, TX, building the platforms the city's tech community runs on. Founder of DEVSA. Open to full-time roles and contract work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jesse Hernandez — Full-Stack Engineer, San Antonio",
    description:
      "Jesse Hernandez (jessebubble), a full-stack engineer in San Antonio, TX, building the platforms the city's tech community runs on. Founder of DEVSA. Open to full-time roles and contract work.",
    creator: "@jessebubble",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ colorScheme: 'light' }}
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable} ${GeistPixelGrid.variable} ${GeistPixelCircle.variable} ${GeistPixelTriangle.variable} ${GeistPixelLine.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
