import type { Metadata, Viewport } from "next";
import { Fredoka, Lilita_One, Press_Start_2P } from "next/font/google";
import "./globals.css";

const lilita = Lilita_One({ variable: "--font-lilita", weight: "400", subsets: ["latin"] });
const fredoka = Fredoka({ variable: "--font-fredoka", weight: ["400", "500", "600", "700"], subsets: ["latin"] });
// pixel type stays inside the game screen only
const pressStart = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"] });

const SITE = "https://zereblast.org";
const DESC = "The arcade that levels you up. Blast the glitch, open your daily chest, clear quests, climb the Season 01 Blast Pass and unlock blasters, titles and frames. Free, no account, no download.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "ZEREBLAST · Blast. Loot. Level up.", template: "%s · ZEREBLAST" },
  description: DESC,
  icons: { icon: [{ url: "/icon.svg?v=4", type: "image/svg+xml" }], apple: "/apple-icon.png?v=4" },
  openGraph: { title: "ZEREBLAST · Blast. Loot. Level up.", description: DESC, siteName: "ZEREBLAST", type: "website", url: SITE, images: [{ url: "/og.png?v=4", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "ZEREBLAST · Blast. Loot. Level up.", description: DESC, images: ["/og.png?v=4"] },
};

export const viewport: Viewport = { themeColor: "#ffc93c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lilita.variable} ${fredoka.variable} ${pressStart.variable}`}>
      <body>{children}</body>
    </html>
  );
}
