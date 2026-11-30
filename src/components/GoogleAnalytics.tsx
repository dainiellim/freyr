import Script from "next/script";

// Google Analytics 4, as on the sister sites. Cloudflare build variables apply to every branch,
// so only main builds load it; dev and preview builds send nothing.
const GA_ID = process.env.WORKERS_CI_BRANCH === "main" ? process.env.NEXT_PUBLIC_GA_ID : undefined;

export default function GoogleAnalytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
