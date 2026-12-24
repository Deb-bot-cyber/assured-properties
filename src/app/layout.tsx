import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Analytics from "@/components/Analytics";
import { site, siteUrl } from "@/lib/site";

/** Brand Guide: Montserrat headings · Inter body. */
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

/** Suggested homepage SEO from the Brand Guide (p.5). */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "Assured Properties Namibia | Buy, Sell, Rent & Manage", template: `%s | ${site.name}` },
  description:
    "Discover a fresh approach to real estate with Assured Properties, a proudly Namibian-owned estate agency offering sales, rentals and property management.",
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Assured Properties Namibia | Buy, Sell, Rent & Manage",
    description:
      "Discover a fresh approach to real estate with Assured Properties, a proudly Namibian-owned estate agency offering sales, rentals and property management.",
    url: siteUrl(),
    images: [{ url: "/logo.png", width: 1179, height: 625, alt: "Assured Properties — Quality Assured" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <Analytics />
      </body>
    </html>
  );
}
