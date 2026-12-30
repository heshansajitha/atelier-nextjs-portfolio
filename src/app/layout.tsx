import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Anton, Cormorant_Garamond, JetBrains_Mono, Manrope, Noto_Sans_Sinhala, Plus_Jakarta_Sans } from "next/font/google";
import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";
import { theme } from "@/config/theme.config";
import { ShellFrame } from "@/components/shell/ShellFrame";
import { attributionBanner } from "@/lib/core/attribution";
import { personJsonLd } from "@/lib/jsonld";
import { absoluteUrl, asset } from "@/lib/site";
import "./globals.css";

const headline = Manrope({ subsets: ["latin"], weight: ["300", "400", "600", "700"], variable: "--font-headline" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const sinhala = Noto_Sans_Sinhala({ subsets: ["sinhala"], variable: "--font-sinhala", preload: false });
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: { default: `${portfolio.identity.name} | ${portfolio.identity.title}`, template: seo.titleTemplate },
  description: seo.description,
  icons: { icon: asset("/favicon.png"), apple: asset("/apple-touch-icon.png") },
  openGraph: { type: "website", locale: seo.locale, images: [{ url: absoluteUrl("/og.jpg"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", creator: seo.xHandle, images: [absoluteUrl("/og.jpg")] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0b0e" };

const radius = { sharp: "0px", soft: "4px", round: "10px" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const preset = theme.presets[theme.preset] ?? Object.values(theme.presets)[0];
  const variables = {
    "--deck": preset?.deck,
    "--deck-deep": preset?.deckDeep,
    "--deck-ink": preset?.deckInk,
    "--accent": preset?.accent,
    "--gold": preset?.gold,
    "--volt": preset?.volt,
    "--core": preset?.core,
    "--radius": radius[theme.corners],
  } as CSSProperties;
  const boot = `(function(){var d=document.documentElement;d.classList.add("js");${
    theme.allowSwitching ? 'try{var t=localStorage.getItem("atelier-theme");if(t==="dark"||t==="light")d.dataset.theme=t}catch(e){}' : ""
  }})()`;
  const fonts = [headline, body, mono, sinhala, display, serif].map((font) => font.variable).join(" ");

  return (
    <html lang="en" data-theme={theme.defaultMode} className={fonts} style={variables} suppressHydrationWarning>
      <head>
        <template dangerouslySetInnerHTML={{ __html: `\n${attributionBanner()}\n` }} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd() }} />
      </head>
      <body>
        <ShellFrame>{children}</ShellFrame>
      </body>
    </html>
  );
}
