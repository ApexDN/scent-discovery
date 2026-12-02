import type { Metadata, Viewport } from "next";
import { AgeGate } from "@/components/AgeGate";
import { CartDrawer } from "@/components/CartDrawer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#080706",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://scent-discovery-x2nv.vercel.app",
  ),
  title: {
    default: "Scent Scout — Find your three before the full bottle",
    template: "%s · Scent Scout",
  },
  description:
    "A fragrance discovery shop for 5 ml and 10 ml travel samples. Take the Scent Finder quiz and get a three-piece box built for your weather, occasion, and notes.",
  keywords: [
    "fragrance samples",
    "perfume decants",
    "travel atomizer",
    "scent quiz",
    "discovery set",
    "niche fragrance",
  ],
  openGraph: {
    title: "Scent Scout — Find your three before the full bottle",
    description:
      "Curated 5 ml fragrance samples and a scent quiz that builds a three-piece box around how you actually live.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <AgeGate />
        </CartProvider>
      </body>
    </html>
  );
}
