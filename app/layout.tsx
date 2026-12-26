import type { Metadata } from "next";
import { Barlow_Condensed, Space_Grotesk, IBM_Plex_Mono, Rajdhani, Bebas_Neue, Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SiteNav from "@/components/nav/SiteNav";
import { SITE_CONSTANTS } from "@/data/constants";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SplashCursorWrapper from "@/components/effects/SplashCursorWrapper";

const barlowCondensed = Barlow_Condensed({ 
  weight: ["600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  preload: false,
});

const spaceGrotesk = Space_Grotesk({ 
  weight: ["300", "400", "600"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  preload: false,
});

const ibmPlexMono = IBM_Plex_Mono({ 
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  preload: false,
});

const rajdhani = Rajdhani({ 
  weight: ["300", "500", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
  preload: false,
});

const bebasNeue = Bebas_Neue({ 
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  preload: false,
});

// the reading font, on screen from the first paint
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

// Newsreader at its largest optical size only (the one the headings use): 272 KB of font files became a fraction
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-roman.woff2", weight: "400 500", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-newsreader",
});

const title = "Srikhanth | AI engineer for LLM voice agents and evaluation";
const description = "AI engineer in Chennai building LLM voice agents in ten languages, and the evaluations that prove they behave. Case studies, Prompt Studio and MedBot.";
const image = { url: "/hero/og.jpg", width: 1200, height: 630, alt: "A stone statue of Srikhanth looking up, with colourful cards of the work circling above the face" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONSTANTS.url),
  title,
  description,
  authors: [{ name: "Srikhanth", url: SITE_CONSTANTS.url }],
  creator: "Srikhanth",
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Srikhanth", images: [image], locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${rajdhani.variable} ${bebasNeue.variable} ${manrope.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-[#121212] text-white font-light tracking-wide overflow-x-hidden min-h-screen" suppressHydrationWarning>
        <SplashCursorWrapper />
        <SiteNav />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
