import { guideSize, guideSrc } from "@/lib/guides";
import type { GuideName } from "@/lib/guides";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

/**
 * A labelled table picture with its caption. Below the game, so it loads lazily. The picture
 * itself is the same in every language; the alt text and caption are translated.
 */
export default function GuideFigure({ name, locale = "en" }: { name: GuideName; locale?: Locale }) {
  const { alt, caption } = UI[locale].figures[name];
  const { width, height } = guideSize(name);
  return (
    <figure className="guide-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={guideSrc(name)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
