import type { Metadata } from "next";
import "@fontsource/anton";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter-tight";
import "./globals.css";

export const metadata: Metadata = {
  title: "Off Market — Exclusive Listings",
  description: "Helping great people go off the market. Hand-picked singles, listed by the friends who know them best.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
