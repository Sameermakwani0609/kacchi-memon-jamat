import type { Metadata } from "next";
import { siteUrl } from "./site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Kacchi Memon Jamat | Ner",
  description:
    "Rooted in Kutch and growing in Ner, Kacchi Memon Jamat brings members together through education, health, welfare, sports and community heritage.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Kacchi Memon Jamat | Ner",
    description:
      "Rooted in Kutch and growing in Ner, Kacchi Memon Jamat brings members together through education, health, welfare, sports and community heritage.",
    siteName: "Kacchi Memon Jamat Ner",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
