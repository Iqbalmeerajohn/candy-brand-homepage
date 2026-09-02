import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";

import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

/* Self-hosted by next/font: no render-blocking request to Google, no CLS. */
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

// Matches the Vercel project name (candy-brand-homepage), which is the domain
// Vercel assigns by default. Confirm against the real production URL after the
// first deploy — this only affects absolute URLs in the OG/Twitter tags.
const SITE_URL = "https://candy-brand-homepage.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "CHOMPY — Little Bites of Happiness",
  description:
    "A little candy studio making colorful, characterful treats — with a friendly face in every wrapper. Meet the gummies, lollies, choco clouds and fizzy rings.",
  keywords: ["candy", "confectionery", "gummies", "lollipops", "chocolate", "CHOMPY"],
  authors: [{ name: "CHOMPY" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "CHOMPY",
    title: "CHOMPY — Little Bites of Happiness",
    description:
      "Colorful little treats made to turn an ordinary afternoon into something worth smiling about.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CHOMPY — Little Bites of Happiness",
    description:
      "Colorful little treats made to turn an ordinary afternoon into something worth smiling about.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#e11d48",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
