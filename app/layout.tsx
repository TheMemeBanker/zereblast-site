import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Press_Start_2P, Space_Grotesk, Unbounded } from "next/font/google";
import { PlayProvider } from "@/components/Play";
import { Footer, Masthead, StatusBar } from "@/components/Shell";
import "./globals.css";

const unbounded = Unbounded({ variable: "--font-unbounded", weight: ["700", "800", "900"], subsets: ["latin"] });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", weight: ["400", "500", "600", "700"], subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", weight: ["500", "600"], subsets: ["latin"] });
// pixel type stays inside the game screen only
const pressStart = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"] });

const SITE = "https://zereblast.org";
const TITLE = "ZEREBLAST · Light it up.";
const DESC = "A free pocket arcade from the Zerebro universe. Blast the glitch, bring down the Entity, vent a daily heat cache, clear three ops a day and climb the Season 01 ascent for blasters, titles and plate frames. No account, no download.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s · ZEREBLAST" },
  description: DESC,
  icons: { icon: [{ url: "/icon.svg?v=6", type: "image/svg+xml" }], apple: "/apple-icon.png?v=6" },
  openGraph: { title: TITLE, description: DESC, siteName: "ZEREBLAST", type: "website", url: SITE, images: [{ url: "/og.png?v=6", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png?v=6"] },
};

export const viewport: Viewport = { themeColor: "#0c0807", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${unbounded.variable} ${grotesk.variable} ${plexMono.variable} ${pressStart.variable}`}>
      <body>
        <PlayProvider>
          <StatusBar />
          <Masthead />
          <main>{children}</main>
          <Footer />
        </PlayProvider>
      </body>
    </html>
  );
}
