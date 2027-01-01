import type { Metadata, Viewport } from "next";
import { Archivo, Bowlby_One, Press_Start_2P, Space_Mono } from "next/font/google";
import { PlayProvider } from "@/components/Play";
import { Footer, Masthead, StatusBar } from "@/components/Shell";
import "./globals.css";

const display = Bowlby_One({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const body = Archivo({ variable: "--font-body", subsets: ["latin"] });
const mono = Space_Mono({ variable: "--font-mono", weight: ["400", "700"], subsets: ["latin"] });
// pixel type stays inside the game screen only
const pressStart = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"] });

const SITE = "https://zereblast.org";
const TITLE = "ZEREBLAST · Blast first.";
const DESC = "A free pocket arcade from the Zerebro universe, printed fresh every day. Blast the glitch, knock out the Entity, crack a daily crate, take on three dares and climb sixteen levels of Season 01 for blasters, titles and card frames. No account, no download.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s · ZEREBLAST" },
  description: DESC,
  icons: { icon: [{ url: "/icon.svg?v=7", type: "image/svg+xml" }], apple: "/apple-icon.png?v=7" },
  openGraph: { title: TITLE, description: DESC, siteName: "ZEREBLAST", type: "website", url: SITE, images: [{ url: "/og.png?v=7", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png?v=7"] },
};

export const viewport: Viewport = { themeColor: "#fff4de", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${pressStart.variable}`}>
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
