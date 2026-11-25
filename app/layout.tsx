import type { Metadata, Viewport } from "next";
import { Raleway, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://midesglobalrealtors.com";
const defaultTitle = "Mides Global Realtors | Your Trusted Real Estate Partner in Lagos";
const description =
  "Find your dream home or investment property in Lekki, VI, Ikoyi, Ajah, and across Nigeria. Over 5 years of excellence in property sales and rentals.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Mides Global Realtors",
  },
  description,
  keywords:
    "real estate lagos, property for sale lekki, rent apartment ajah, mides global realtors",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Mides Global Realtors",
    title: defaultTitle,
    description,
    images: [{ url: "/images/hero-bg.jpg", alt: "Mides Global Realtors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: ["/images/hero-bg.jpg"],
  },
  icons: {
    icon: [{ url: "/images/logo.jpg", sizes: "64x64", type: "image/jpeg" }],
    apple: [{ url: "/images/logo.jpg", sizes: "64x64" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1520",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raleway.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}