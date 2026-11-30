import { SITE, abs } from "./site";
import type { Faq } from "@/components/GamePage";

/** Structured data (schema.org) helpers, rendered as JSON-LD by <JsonLd>. Paths are site-relative. */

export const publisher = { "@type": "Organization", name: SITE.name, url: SITE.url };

/** Home › ... › this page, as [name, path] pairs. */
export const breadcrumbs = (trail: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const faqPage = (faq: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Several things about one page, linked as one graph. */
export const graph = (...items: object[]) => ({ "@context": "https://schema.org", "@graph": items });
