import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://motovillage.in"),
  title: "MOTOVILLAGE | Premium Car Workshop & Tuning",
  description: "Concourse detailing, engine blueprinting, performance tuning, and bespoke restoration for elite supercars in Rajkot, Gujarat.",
  keywords: ["Car Workshop Rajkot", "PPF", "Ceramic Coating", "Car Service", "Supercar Tuning Gujarat"],
  openGraph: {
    title: "MOTOVILLAGE | Premium Car Workshop & Tuning",
    description: "Rajkot's premier destination for high-end automotive care, PPF, and detailing.",
    url: "https://motovillage.in",
    siteName: "Motovillage",
    images: [
      {
        url: "/servicedesctopback.png", // Using existing high-quality asset as fallback OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOTOVILLAGE | Premium Car Workshop",
    description: "Rajkot's premier destination for high-end automotive care.",
    images: ["/servicedesctopback.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}

