import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import RootShell from "@/components/RootShell";
import { SITE } from "@/lib/site";
import { OG_IMAGE, OG_LOCALE, TRANSLATIONS, isLive, isTranslation } from "@/i18n/locales";
import { CONTENT } from "@/i18n/content";

type Params = Promise<{ locale: string }>;

// Only the translations live under a prefix; anything else here is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => TRANSLATIONS.filter(isLive).map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isTranslation(locale)) return {};
  const home = CONTENT[locale]["/"];
  if (!home) return {};
  return {
    metadataBase: new URL(SITE.url),
    title: { default: `${home.title} | ${SITE.name}`, template: `%s | ${SITE.name}` },
    description: home.description,
    openGraph: { siteName: SITE.name, type: "website", locale: OG_LOCALE[locale], images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = { themeColor: "#0b2e1b", width: "device-width", initialScale: 1 };

export default async function TranslationLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { locale } = await params;
  if (!isTranslation(locale)) notFound();
  return <RootShell locale={locale}>{children}</RootShell>;
}
