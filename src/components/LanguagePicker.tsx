"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HREFLANG, LANG_TAG, LOCALES, LOCALE_INFO, isLive, isTranslated, localePath, splitLocale } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { useLocale, useUi } from "@/i18n/LocaleProvider";

function Flag({ locale }: { locale: Locale }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={LOCALE_INFO[locale].flag} alt="" width={20} height={14} className="lang-flag" />;
}

/** "[flag] English ▾", opening the list of languages (i18n/locales.ts). Each links to this same page in that language. */
/** `inHeader`: the dark header's version, opening downwards; the label hides on smaller screens, leaving the flag. */
export default function LanguagePicker({ inHeader = false }: { inHeader?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = useLocale();
  const ui = useUi();
  const path = splitLocale(usePathname()).path;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={box} className={`lang ${inHeader ? "lang-header" : ""}`}>
      <button type="button" className="lang-button" aria-haspopup="listbox" aria-expanded={open} aria-label={ui.lang.current(LOCALE_INFO[current].label)} onClick={() => setOpen((o) => !o)}>
        <Flag locale={current} />
        <span className="lang-label">{LOCALE_INFO[current].label}</span>
        <span aria-hidden className="lang-caret">▾</span>
      </button>
      {open && (
        <ul className="lang-list" role="listbox" aria-label={ui.lang.menu}>
          {LOCALES.map((l) => (
            <li key={l} role="option" aria-selected={l === current}>
              {isLive(l) ? (
                // A guide is English only, so the other languages open their home page.
                <a href={localePath(l, isTranslated(path) ? path : "/")} hrefLang={HREFLANG[l]} lang={LANG_TAG[l]}>
                  <Flag locale={l} />
                  {LOCALE_INFO[l].label}
                </a>
              ) : (
                // Not live yet: shown, but not a link.
                <span className="lang-soon" lang={LANG_TAG[l]} aria-disabled="true" title={ui.lang.soon}>
                  <Flag locale={l} />
                  {LOCALE_INFO[l].label}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
