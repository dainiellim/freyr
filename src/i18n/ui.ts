import type { Locale } from "./locales";
import { en } from "./ui-en";
import { es } from "./ui-es";
import { pt } from "./ui-pt";
import { de } from "./ui-de";
import { fr } from "./ui-fr";
import { it } from "./ui-it";
import { ja } from "./ui-ja";
import { ko } from "./ui-ko";
import { zh } from "./ui-zh";
import { zhTw } from "./ui-zh-tw";
import { pl } from "./ui-pl";
import { nl } from "./ui-nl";
import { cs } from "./ui-cs";
import { no } from "./ui-no";

/**
 * Every piece of interface text: the header and footer, the frame around the articles, and
 * everything on the game tables. Page copy (articles, FAQs, titles) lives in i18n/content.
 *
 * Wording follows each language's usual card terms (as on justplaycards.net): Spanish tú with
 * mazo, descarte, bases, bazas and triunfo; Brazilian Portuguese você with monte, descarte,
 * fundações and vazas; German du with Talon, Ablage, Zielstapel and Stich; French vous with
 * pioche, défausse, fondations and plis; Italian tu with mazzo, scarti, fondazioni and prese.
 *
 * Each language lives in its own file (ui-en.ts, ui-es.ts, …), so a page's scripts carry only its
 * own language: client components get theirs from the page's UiProvider (i18n/ui-providers),
 * never from this table. This table is for the server.
 */
import type { Ui } from "./ui-en";

export type { Ui };
export { cardName, tileName, characterName } from "./ui-names";

export const UI: Record<Locale, Ui> = { en, es, pt, de, fr, it, ja, ko, zh, "zh-tw": zhTw, pl, nl, cs, no };
