import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pulselabs.nl"),
  title:
    "Pulse Labs – Customer Experience, Innovatie, Campagnes & Data-driven Marketing",
  description:
    "Pulse Labs is een digitaal bureau gespecialiseerd in klantbeleving (CX), klantreizen, innovatie & strategie, creatieve campagnes en data-gedreven sales funnels. Wij creëren naadloze ervaringen die jouw klanten raken én converteren.",
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Pulse Labs – Customer Experience, Innovatie, Campagnes & Data-driven Marketing",
    description:
      "Pulse Labs is een digitaal bureau gespecialiseerd in klantbeleving (CX), klantreizen, innovatie & strategie, creatieve campagnes en data-gedreven sales funnels.",
    url: "https://pulselabs.nl",
    siteName: "Pulse Labs",
    images: [{ url: "/og-default.svg", width: 1200, height: 630 }],
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Pulse Labs – Customer Experience, Innovatie, Campagnes & Data-driven Marketing",
    description:
      "CX-gedreven design- en technologiestudio. We creëren end-to-end klantreizen die raken, converteren en vertrouwen bouwen.",
    images: ["/og-default.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>        
        <Header />
        <main>{children}</main>
        <Footer />
        <Script id="ld-org" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Pulse Labs",
            url: "https://pulselabs.nl",
            logo: "https://pulselabs.nl/og-default.svg",
            sameAs: [
              "https://www.linkedin.com/company/pulse-labs"
            ],
          })}
        </Script>
      </body>
    </html>
  );
}
