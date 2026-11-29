import type { Metadata, Viewport } from "next";
import { Inter, Press_Start_2P, Silkscreen } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const silkscreen = Silkscreen({ variable: "--font-silkscreen", weight: ["400", "700"], subsets: ["latin"] });
const pressStart = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"] });

const SITE = "https://zereblast.org";
const DESC = "A pocket arcade with a pulse. Blast the glitch, bring down the Entity, clear the daily missions, climb from ROOKIE to LEGEND. No account, no download.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "ZEREBLAST", template: "%s — ZEREBLAST" },
  description: DESC,
  icons: { icon: [{ url: "/icon.svg?v=3", type: "image/svg+xml" }], apple: "/apple-icon.png?v=3" },
  openGraph: { title: "ZEREBLAST", description: DESC, siteName: "ZEREBLAST", type: "website", url: SITE, images: [{ url: "/og.png?v=3", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "ZEREBLAST", description: DESC, images: ["/og.png?v=3"] },
};

export const viewport: Viewport = { themeColor: "#06070B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${silkscreen.variable} ${pressStart.variable}`}>
      <body>{children}</body>
    </html>
  );
}
