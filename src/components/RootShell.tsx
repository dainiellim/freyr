import Script from "next/script";
import type { ReactNode } from "react";
import "@fontsource/poppins/latin-700.css";
import "@/app/globals.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import GoogleAnalytics from "./GoogleAnalytics";
import LocaleProvider from "@/i18n/LocaleProvider";
import UiProvider from "@/i18n/ui-providers";
import { LANG_TAG } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";

/**
 * The whole document, shared by the English and the translated root layouts, so each language
 * gets its own <html lang> (each route group has its own root layout).
 */
export default function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={LANG_TAG[locale]}>
      <body>
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <LocaleProvider locale={locale}>
          <UiProvider locale={locale}>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter locale={locale} />
          </UiProvider>
        </LocaleProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
