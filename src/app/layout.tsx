import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kacchi Memon Jamat | Ner",
  description:
    "Rooted in Kutch and growing in Ner, Kacchi Memon Jamat brings members together through education, health, welfare, sports and community heritage.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
