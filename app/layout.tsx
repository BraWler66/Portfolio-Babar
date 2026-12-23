import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import { SITE } from "@/lib/profile";
import "./globals.css";

// Overpass is drawn from Highway Gothic, the lettering on road signs.
const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass", display: "swap" });

const title = "Babar Ali, AI Engineer";
const description =
  "AI engineer in Islamabad building LLM products end to end: retrieval, agents and evaluation, plus the APIs, extensions and mobile apps around them.";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b4f3a" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  authors: [{ name: "Babar Ali" }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Babar Ali", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>{children}</body>
    </html>
  );
}
