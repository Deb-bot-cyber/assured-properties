import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import { site, siteUrl } from "@/lib/site";

/** Lato across the whole project: regular/bold body + heavy display headings. */
const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"], style: ["normal", "italic"], variable: "--font-sans", display: "swap" });
const latoDisplay = Lato({ subsets: ["latin"], weight: ["700", "900"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

/** Suggested homepage SEO from the Brand Guide (p.5). */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "Assured Properties Namibia | Buy, Sell, Rent & Manage", template: `%s | ${site.name}` },
  description:
    "Discover a fresh approach to real estate with Assured Properties, a proudly Namibian-owned estate agency offering sales, rentals and property management.",
  formatDetection: { telephone: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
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

/** Root shell only — public chrome lives in (public)/layout.tsx; admin has its own shell with a blank top bar. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lato.variable} ${latoDisplay.variable}`}>
      <body className="min-h-screen flex flex-col font-sans">{children}</body>
    </html>
  );
}
