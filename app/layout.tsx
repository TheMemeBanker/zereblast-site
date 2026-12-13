import type { Metadata, Viewport } from "next";
import { Anton, Inter_Tight, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", weight: ["400", "500", "600", "700", "800", "900"], subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", weight: ["500", "700"], subsets: ["latin"] });
// pixel type stays inside the game screen only
const pressStart = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"] });

const SITE = "https://zereblast.org";
const TITLE = "ZEREBLAST · Every run counts.";
const DESC = "The Blast League. A free pocket arcade where every run counts: blast the glitch, take down the Entity, claim a daily supply drop, close contracts and climb the Season 01 ladder for blasters, titles and card frames. No account, no download.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s · ZEREBLAST" },
  description: DESC,
  icons: { icon: [{ url: "/icon.svg?v=5", type: "image/svg+xml" }], apple: "/apple-icon.png?v=5" },
  openGraph: { title: TITLE, description: DESC, siteName: "ZEREBLAST", type: "website", url: SITE, images: [{ url: "/og.png?v=5", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png?v=5"] },
};

export const viewport: Viewport = { themeColor: "#0a0a0b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${interTight.variable} ${jetbrains.variable} ${pressStart.variable}`}>
      <body>{children}</body>
    </html>
  );
}
