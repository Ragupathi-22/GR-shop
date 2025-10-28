// app/layout.tsx
import type { Metadata } from "next";
import { Toaster } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";
import { GlobalLoadingProvider } from "@/context/GlobalLoadingContext";
import { GlobalLoader } from "@/components/loading/globalLoader";


export const metadata: Metadata = {
  title: "My Ecommerce Store",
  description: "Built with Next.js and WooCommerce",
  
  // Canonical URL for root domain
  alternates: {
    canonical: "https://gr-shop-2.vercel.app/",
  },

  // OpenGraph metadata for social sharing (Facebook, LinkedIn, etc.)
  openGraph: {
    title: "My Ecommerce Store",
    description: "Built with Next.js and WooCommerce",
    url: "https://gr-shop-2.vercel.app/",
    siteName: "My Ecommerce Store",
    type: "website",
    // images: [ { url: "https://gr-shop-2.vercel.app/default-og-image.jpg", width: 1200, height: 630 } ], // Add if you have a default OG image
  },

  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "My Ecommerce Store",
    description: "Built with Next.js and WooCommerce",
    // site: "@twitterhandle", // Optional, your twitter @ handle
    // creator: "@twitterhandle", // Optional, creator's twitter
    // image: "https://gr-shop-2.vercel.app/default-twitter-image.jpg", // Optional
  },

  // Robots meta tag for controlling index/follow (default is index, follow)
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

  // Other metadata can include icons, theme color, manifest, authors, etc.
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  themeColor: "#ffffff",
  manifest: "/site.webmanifest",
  // optionally authors, publisher, etc. if relevant
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <GlobalLoadingProvider>
          <GlobalLoader />
          <AuthProvider>
            <CartProvider>
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
              <Toaster position="bottom-right" />
            </CartProvider>
          </AuthProvider>
        </GlobalLoadingProvider>
      </body>
    </html>
  );
}
