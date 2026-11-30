import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Solitaire – Play Free Online | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: "Play Solitaire, Spider, FreeCell, Pyramid, Spades, Hearts and Mahjong free online. No download, no sign-up.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b2e1b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
