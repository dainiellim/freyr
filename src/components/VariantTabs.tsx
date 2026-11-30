import Link from "next/link";

/**
 * Tabs in the game bar for a game's variants. A variant with its own keyword page is a link
 * (Turn 1 / Turn 3, Spider's suits); a setting that stays on the page is a button (Pyramid's passes).
 */
export interface VariantTab {
  label: string;
  current: boolean;
  href?: string;
  onClick?: () => void;
}

export default function VariantTabs({ label, tabs }: { label: string; tabs: VariantTab[] }) {
  return (
    <nav className="variant-tabs" aria-label={label}>
      {tabs.map((t) =>
        t.href ? (
          <Link key={t.label} href={t.href} aria-current={t.current ? "page" : undefined}>
            {t.label}
          </Link>
        ) : (
          <button key={t.label} type="button" aria-pressed={t.current} onClick={t.onClick}>
            {t.label}
          </button>
        ),
      )}
    </nav>
  );
}
