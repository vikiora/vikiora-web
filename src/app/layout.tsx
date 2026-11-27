import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/animations/motion-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { company } from "@/content/company";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "Vikiora | AI Digital Growth",
    template: "%s | Vikiora",
  },
  description: company.description,
  applicationName: company.name,
  keywords: [
    "Vikiora",
    "AI Digital Growth",
    "artificial intelligence",
    "intelligent automation",
    "software development",
    "web applications",
    "digital growth",
    "digital products",
  ],
  authors: [{ name: company.name, url: company.url }],
  creator: company.name,
  publisher: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title: "Vikiora | AI Digital Growth",
    description: company.description,
    locale: "en_US",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "VIKIORA — AI Digital Growth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikiora | AI Digital Growth",
    description: company.description,
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#080B14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
