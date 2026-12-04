import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { company, siteConfig } from "@/data/company";
import { JsonLd, organizationJsonLd, socialImage } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${company.name}`,
  },
  description: siteConfig.description,
  applicationName: company.name,
  keywords: [
    "Indian coffee exporter",
    "Indian black pepper supplier",
    "Indian cardamom exporter",
    "green coffee beans India",
    "Malabar black pepper",
    "green cardamom export",
    "B2B spice supplier India",
  ],
  authors: [{ name: company.name }],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: company.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [socialImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
  icons: {
    // The vector mark scales to any tab size; iOS needs a raster, so the touch
    // icon is the logo scaled to 180px with the design untouched.
    icon: [{ url: "/brand/dj-export-mark.svg", type: "image/svg+xml" }],
    apple: [
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#10231b",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased">
        {/*
          Every reveal is server-rendered in its hidden state — opacity 0, a
          clipped frame, a word translated out of its mask — and is brought back
          by JavaScript. With scripting off that is a blank page rather than an
          unanimated one, so the same end states the reduced-motion block pins
          are pinned here too. It costs one inert style element.
        */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}
[data-label-reveal]{letter-spacing:0.32em!important}
[data-scroll-veil]{opacity:0!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-bronze-500 focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink-950"
        >
          Skip to content
        </a>
        {/*
          Renders nothing. It mounts Lenis and joins it to GSAP's ticker, and it
          declines to mount at all on a coarse pointer or under reduced motion —
          see the note in the component.
        */}
        <MotionProvider>
          {/* Inside the provider — it reads the reader's motion preference. */}
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
