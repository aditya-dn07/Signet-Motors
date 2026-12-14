import type { Metadata, Viewport } from "next";
import "@fontsource/tinos/latin-400.css";
import "@fontsource/tinos/latin-400-italic.css";
import "@fontsource/tinos/latin-700.css";
import "@fontsource-variable/source-sans-3";
import "./globals.css";
import "./inner-pages.css";
import "./page-designs.css";
import "./editorial-sections.css";
import "./blog-journal.css";
import "./showroom.css";
import "./vehicle-detail.css";
import "./information-pages.css";
import "./dealership.css";
import "./home-additions.css";
import "./site-refinements.css";
import "./vehicle-filters.css";
import "./product-theme.css";
import "./individual-vehicle.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://signetmotors.co.nz"),
  title: "Home of Quality Cars | Signet Motors, Glen Eden",
  description: "Explore quality cars from Signet Motors, with transparent auction information, finance options, and buyer support across New Zealand.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Home of Quality Cars | Signet Motors",
    description: "Ready to find a quality Japanese import? Start by browsing our stock, book a viewing, or contact our team.",
    type: "website",
    locale: "en_NZ",
    images: [{ url: "/images/20260417_141828.webp", width: 4000, height: 3000, alt: "Lexus RX at Signet Motors in Glen Eden" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#F6F5F0" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NZ"><body>{children}</body></html>;
}



