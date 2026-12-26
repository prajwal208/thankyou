import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Bodoni_Moda } from "next/font/google";
import { wedding } from "@/content";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
const alegreya = Alegreya_Sans({ subsets: ["latin"], weight: "400", variable: "--font-alegreya", display: "swap" });

const title = `With Hearts Full of Gratitude | ${wedding.groom} & ${wedding.bride}`;
const description =
  "Thank you for celebrating with us! Your presence, love, blessings, and warm wishes made memories that we will cherish forever.";
const share = {
  url: "/photos/share.jpg",
  width: 1200,
  height: 630,
  alt: `${wedding.groom} and ${wedding.bride} on their wedding day`,
};

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: [share] },
  twitter: { card: "summary_large_image", title, description, images: [share] },
};

export const viewport: Viewport = { themeColor: "#43091a", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${alegreya.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY"]{opacity:1!important;transform:none!important}.palace-doors{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
