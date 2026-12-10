import type { Metadata } from "next";
import "./globals.css";
import { MetaPixel } from "@/components/meta-pixel";
import { VisitorTracker } from "@/components/visitor-tracker";
import { LanguageProvider } from "@/components/language-provider";
import { CartProvider } from "@/components/cart-provider";

export const metadata: Metadata = {
  title: "TALBETAL — Trends & Gadgets",
  description: "Trends, gadgets and everyday essentials from TALBETAL.",
  metadataBase: new URL("https://talbetal.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "TALBETAL",
    title: "TALBETAL — Trends & Gadgets",
    description: "Trends, gadgets and everyday essentials from TALBETAL.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "TALBETAL — Trends & Gadgets",
    description: "Trends, gadgets and everyday essentials from TALBETAL.",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: "/talbetal-logo.jpeg",
    shortcut: "/talbetal-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased"><LanguageProvider><CartProvider><MetaPixel /><VisitorTracker />{children}</CartProvider></LanguageProvider></body>
    </html>
  );
}
