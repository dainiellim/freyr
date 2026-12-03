import Link from "next/link";
import { GAMES, inLocale } from "@/lib/games";
import { SITE } from "@/lib/site";
import { localePath } from "@/i18n/locales";
import type { Locale } from "@/i18n/locales";
import { UI } from "@/i18n/ui";

/**
 * Centred, three rows: the games, the site's own pages, the copyright. The language picker is
 * in the header.
 */
export default function SiteFooter({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const p = (path: string) => localePath(locale, path);
  return (
    <footer className="site-footer">
      <nav aria-label={ui.nav.games} className="footer-games">
        {GAMES.filter((g) => g.ready && inLocale(g, locale)).map((g) => (
          <Link key={g.path} href={p(g.path)}>{ui.games[g.path].name}</Link>
        ))}
      </nav>
      <nav aria-label={ui.footer.site} className="footer-site">
        <Link href={p("/all-games")}>{ui.footer.allGames}</Link>
        <Link href={p("/guides")}>{ui.footer.howToPlay}</Link>
        <Link href={p("/about")}>{ui.footer.about}</Link>
        <Link href={p("/privacy")}>{ui.footer.privacy}</Link>
        <Link href={p("/terms")}>{ui.footer.terms}</Link>
      </nav>
      <p className="footer-copy">© {new Date().getFullYear()} {SITE.name}. {ui.footer.copy}</p>
    </footer>
  );
}
