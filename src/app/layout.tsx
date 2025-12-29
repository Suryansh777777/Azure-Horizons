import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat, Allura } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni-moda",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const allura = Allura({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-allura",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azure Horizons | The Ultimate Luxury Yacht Charter",
  description: "Experience liquid opulence with Azure Horizons. Exclusive yacht charters, curated destinations, and unparalleled maritime elegance.",
  keywords: ["Luxury Yacht", "Yacht Charter", "Superyacht", "Azure Horizons", "Travel", "Ocean", "Opulence"],
  openGraph: {
    title: "Azure Horizons | The Ultimate Luxury Yacht Charter",
    description: "Experience liquid opulence with Azure Horizons.",
    type: "website",
    locale: "en_US",
    siteName: "Azure Horizons",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoniModa.variable} ${montserrat.variable} ${allura.variable}`}>
      <body>
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
