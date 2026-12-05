# SEO checking

The checklist every game page and guide must pass before it ships, in any language. It records the
setup the site already uses (section 1), so new pages and translations match the pages that already
rank, and adds the checks that keep copy clean. Run it on new pages, new translations and whenever a
page's copy changes.

A page passes when every **Must** holds. **Should** items are expected unless the review gives a
reason. The numbers come from measuring the site's current 266 game and guide pages: where a rule
gives a range, the current pages sit inside it.

## Scope

| In scope | Out of scope |
|---|---|
| Game pages: `/` (Klondike), `/spider-solitaire`, `/freecell`, `/pyramid-solitaire`, `/tripeaks-solitaire`, `/golf-solitaire`, `/putt-putt-solitaire`, `/spades`, `/hearts`, `/mahjong` and any new game | Hubs and lists: `/all-games`, `/guides` (only sections 4 and 11 apply) |
| Guides: `/guides/how-to-play-*` | About, contact, privacy, terms |
| The same pages in every language | |

## Quick run

1. `npx tsc --noEmit`, `npx vitest run` and `npm run build`. The content tests enforce translated
   title and description widths, unique titles and descriptions, and that each language has exactly
   the pages its games are translated into.
2. Open each page from `out/` and work through sections 2–12.
3. Write the result with the report template at the end.

---

## 1. Current setup (the baseline)

### What the code already does

These come from the templates, so a new page gets them by being wired in correctly. The review only
confirms they're present (section 11).

| Where | What it gives every page |
|---|---|
| `src/app/[locale]/[[...slug]]/page.tsx`, `GamePage`, `GuideArticle` | Canonical, hreflang for every language the page exists in plus `x-default` (zh-tw also covers zh-HK), Open Graph, `twitter:card`, `<html lang>` |
| `src/lib/schema` | Game pages: `VideoGame` + `WebApplication` and `FAQPage`. Guides: `Article`, `BreadcrumbList` and `FAQPage`. The FAQ schema is built from the same `faq` array as the visible FAQ, so they always match |
| `translatedTo` in `src/lib/games.ts` | Which languages get the game: hreflang, menus, game lists, guide lists and the sitemap all follow it, so no language links to a page it doesn't have |
| `src/i18n/content/<lang>.tsx`, `guides/<lang>.tsx`, `<game>/<lang>.tsx` | Per page: `title`, `description`, `name`, `h1` (guides), `faq`, `published` (guides), `body` |
| `src/i18n/ui-<lang>.ts` | Menu and list names (`games`, `guideGame`, `guides`), figure `alt` and `caption`, game interface text |
| `content.test.ts` | Translated titles ≤ 48 wide, descriptions 110–160 wide (CJK counts 2), unique titles and descriptions per language |

### Page outlines

New pages follow the outline of their type. Sections can be added for the game (variants, a board
section, scoring), but the order stays.

**Game page**
1. H1 "Play X online for free" (or local equivalent), then the lead paragraph.
2. H2 "How to play X", with H3s Goal, Setup (with the layout figure where there is one), Rules,
   Controls.
3. H2 "Quick tips": a numbered list of about 5, each with a bold first sentence.
4. Game-specific H2s: variants or settings with a comparison table, names and history, how hard it
   is, why some deals can't be won, scoring.
5. FAQ (template heading "Frequently asked questions"), then "More free games" (template).

**Guide**
1. H1 "How to play X: rules and strategy" (or local equivalent), then the lead paragraph.
2. H2s in this order: The objective · How to set up X (numbered list and figure) · The rules (H3 per
   rule) · Scoring, where the game has it · X strategy (H3 per tip) · History or relatives · Other
   games to try.
3. FAQ (template heading "X questions"), then "Ready to play?" (template).

### Patterns the current pages use

| Element | Current pattern |
|---|---|
| English title | Up to 56 characters before " \| Zolitaire". English guides use their H1 as the title |
| Translated title | Up to 48 wide; game pages "Keyword (other name) – play free", guides "How to play Keyword: rules and tips" |
| H1 | Game pages differ from the title ("Play X online for free"). Guides may use the title as the H1 (English and some translations do) or vary it slightly (tips → strategy) |
| Description | Starts with *Play* (game) or *Learn* / *How to* (guide), keyword first, one rule detail, ends with the benefits (undo, hints, no download or sign-up) |
| FAQ | 5–8 questions. Most name the game, as people search; answers use "it" or "the game" |
| H2s | About half name the game; the template FAQ heading adds one |
| Keyword density | Median 1.9%, 90% of pages under 3.1% |
| Length | Game pages and guides mostly 700–1,200 words (section 6) |
| Cross-links | Game page → its guide and 2–3 related games; guide → game page and related games; each new game also gets a line on one related page in each language (for example, Mahjong → TriPeaks) |
| Hubs | `/all-games` and `/guides` descriptions name every game in that language |
| Guide dates | `published` on each guide; translations carry their own date |

---

## 2. Keywords: local name vs English name

Players search for a game by the name they know, and in many countries that is the English name.
Pick the **primary keyword** per language from what players there actually type, not from a literal
translation.

**Must**
- Research the primary keyword in the target language before writing. Check the country's search
  suggestions, the top game sites and app stores in that language, and that language's Wikipedia.
  Note which name appears most and whether players add a local word (Pasjans, Patience, kabal, 接龍).
- Choose one of these three patterns and note which in the review:
  - **Local name** when it clearly dominates (zh 蜘蛛纸牌, no Edderkoppkabal, ko 프리셀).
  - **English name + local game word** when players keep the English name but add a local word for
    solitaire (pl Pasjans TriPeaks, nl Golf Patience, no Golfkabal, de Golf Solitär).
  - **English name alone** when that is what local sites and players use (cs TriPeaks, FreeCell
    everywhere).
- Follow the language's existing pattern so names stay consistent (see the table in section 13). A
  name that breaks the pattern needs a reason in the review.
- Use exactly the same primary keyword in the page's title, H1, `name`, menus, game lists and the
  links pointing to it.

**Should**
- Collect **secondary keywords**: the other name (English or local), spelling variants (Tri Peaks,
  Tri-Peaks), alternative names (Three Peaks, Tri Towers, Dead King Golf), and intent words in the
  local language (free, online, no download, rules, how to play, strategy).
- Put the strongest secondary name in brackets in the title or in the description, for example
  "Golfkabal (Golf Solitaire)".
- Use the remaining secondary keywords once or twice each in the body, where they fit the sentence:
  a "names and history" section is the natural home for alternative names.

## 3. Title

**Must**
- Translations: width ≤ 48 before " | Zolitaire" (CJK counts 2; enforced by the content test).
  English: ≤ 56 characters before the suffix. Search results may cut " | Zolitaire" but never the
  keyword.
- The primary keyword comes first, or as near the start as the grammar allows.
- Unique across the whole site.
- At most two names for the game (primary plus one in brackets). No lists of names.

**Should**
- Game pages: keyword + intent ("– Play Free Online", "– graj za darmo").
- Guides: "How to play <keyword>: rules and …" or the local equivalent, so the guide doesn't compete
  with its game page for "play" searches.

## 4. Meta description

**Must**
- Width 110–160 (CJK counts 2; enforced by the content test).
- The primary keyword is in the first half, in its natural grammatical form (inflected forms like
  "Pasjansa Golf" count).
- Unique across the whole site, and it describes this page, not the game in general.
- Reads as one or two normal sentences. No comma-separated keyword lists, no repeated keyword, no
  ALL CAPS.

**Should**
- Follows the pattern in section 1: a verb that matches the intent, keyword, one concrete rule
  detail, then the benefits.
- Includes one secondary keyword (the other name or an alternative name).
- Hubs (`/all-games`, `/guides`): when a game is added to a language, its name is added to that
  language's hub descriptions, staying within 110–160.

## 5. H1, lead and headings

**Must**
- Exactly one H1, containing the primary keyword.
- The lead paragraph (`className="lead"`) contains the primary keyword in its first sentence and
  says what the game is and how you win.
- Heading levels are never skipped (H2 under H1, H3 under H2).
- The H2s follow the outline in section 1.

**Should**
- H2s match real searches: "How to play X", "X rules", "X strategy", "X vs Y", "How hard is X?".
- The game name appears in about half the H2s and never in all of them.
- Game pages: the H1 differs from the title. Guides: the H1 may equal the title or vary it slightly.

## 6. Content length

Reference minimums for the page's own copy, counted from the H1 through the FAQ. Leave out the game
itself, the "more games" cards and the "Ready to play?" box. These are targets, not hard caps: a
page that is complete and useful slightly under the target is better than padding.

| Language | Measure | Target (≈ 700–800 English words) |
|---|---|---|
| en, es, pt, fr, it, de, nl, no | words | 700–800 |
| pl, cs | words (inflected languages use about 12% fewer words) | 620–700 |
| ko | Hangul characters | 1,250–1,450 (≈ 530–600 words) |
| ja | Japanese characters (kana + kanji) | 1,500–1,750 |
| zh, zh-tw | Chinese characters | 1,000–1,150 |

The ratios come from the site's own pages: per English word, Korean averages about 1.8 Hangul
characters, Japanese about 2.2 characters and Chinese about 1.4 characters.

**Must**
- A translation carries all the sections of the English page. It may be reworded and adapted, but
  it may not be cut down to save effort.
- New pages under the target get more useful content (strategy, examples, variants, FAQ), never filler.

Accepted as they are (December 2026): the Mahjong guide (under target in 13 languages, English 654
words) and the Pyramid guide in ja and ko (about 3–8% under). Both are complete and are not flagged;
extend them when they are next rewritten. The target applies in full to new pages and new
translations.

## 7. Repetition: phrases and sentences

Repeated sentences read as low-quality or automatically generated content, and near-identical
sibling pages can be treated as duplicates and filtered out of results. Game terms, interface labels
and the same fact on sibling pages are expected; see "Allowed exceptions" in section 8.

**Must**
- No sentence of more than 8 words appears twice on the same page, counting body and FAQ answers
  together. Short rule statements ("Kings are removed on their own.", "Then the cycle starts
  again.") may repeat, for example once in the rules and once in a table or FAQ answer.
- A FAQ answer may cover the same fact as the body but is written differently.
- A descriptive phrase of 6 or more words (benefits, praise, marketing wording such as "free online
  with no download") appears at most twice on a page. Rule statements and key facts don't count:
  how cards move ("one higher or lower", "from King down to Ace", "alternating red and black"),
  the layout ("seven columns of five cards"), card names ("the Queen of Spades"), when something
  is allowed ("hearts can't be led until broken") and defining facts ("almost every deal can be
  won").
- Sibling pages (game page vs its guide, Golf vs Putt Putt, any two variants of one game) share no
  more than 25% of their sentences. Golf and Putt Putt share about 21% today, which is the most on
  the site. Each page answers a different search: the game page "play X", the guide "how to play X
  / X rules", a variant page "what is X and how is it different".
- Two pages in the same language never share a FAQ question word for word, except the standard
  short ones ("Is X free?") with the game name in them.

**Should**
- Don't start more than two consecutive paragraphs or list items with the same word.
- Vary how the game is referred to: primary keyword, short name ("Golf"), pronoun, "the game". Within
  a language, check the new page's opening sentences against the same language's other game pages,
  so they don't all start with the same template.

## 8. Spam flags to avoid

For a full SEO audit, also work through [SEO spam criteria](seo-spam-criteria.md).

**Must**
- **Keyword density:** the primary keyword at roughly 1–3% of words (count each word of a two-word
  keyword). Over 4% gets rewritten, unless a case in "Allowed exceptions" below explains it.
- No keyword lists or "also known as A, B, C, D, E" sentences longer than the real number of names.
  Alternative names go in one natural sentence or a short "names" section.
- No hidden or tiny text, no text in the same colour as the background, no content shown only to
  crawlers.
- Structured data only describes what is visible: no ratings, reviews, prices or awards that the
  page doesn't show and can't back up. (FAQ schema always matches; see section 1.)
- No doorway pages: every page has its own content and purpose (section 7), and none exists only to
  catch a keyword.
- No unverifiable claims like "the best", "#1" or "most popular", and no invented statistics. Facts
  such as dates, inventors and win rates must be correct.
- Internal link anchors vary. The same exact-keyword anchor shouldn't appear more than about twice
  in one page's own copy (menus and lists don't count); use the name, short name and descriptive
  phrases.
- No machine-translation leftovers: English words in running text where the language has its own,
  other languages' or scripts' text (Simplified characters in zh-tw, for example), or literal
  translations of idioms.

### Allowed exceptions

Search engines judge whether repetition helps the reader, not raw counts. These cases repeat words
or sentences on purpose and are fine within the limits shown. They don't count against sections 7
and 8, but list any you rely on under "Exceptions used" in the report.

| Case | Why it's fine | Limit |
|---|---|---|
| **Site template**: menus, footer, breadcrumbs, game lists, "more games" cards, FAQ heading, "Ready to play?" box, buttons | The same on every page by design, and search engines recognise templates | None. Leave it out of length, density and repetition counts |
| **Game terms**: King, Ace, stock, waste, foundation, column, pair, trick, tile, and rule phrases like "one higher or lower" | They're the vocabulary of the rules, not the keyword | None, as long as the sentences around them differ |
| **Rule statements and key facts** repeated on one page: a move rule, the layout, a short "then the cycle starts again", "almost every deal can be won" | The rules section, tables, tips and FAQ answers each need to state the rule they rely on | Short statements (up to about 8 words) or rule phrases; longer sentences are reworded |
| **Game names that are also common words**: Golf, Hearts, Spades, Patience, kabal, Dame de pique | You can't explain golf scoring without "golf", or Hearts without the suit or the Queen of Spades | Count only the uses that refer to the game. Hearts pages reach 4–6% on a raw count today, and that's this case |
| **Short keywords**: FreeCell, Golf, 三峰接龍, 프리셀 | A one-word name reaches a higher percentage at the same natural number of uses | Up to about 5% if every use is needed; above that, swap some for "the game" or a pronoun |
| **Variant pages** (Putt Putt, King–Ace on/off) | They have to name the parent game to explain how they differ | The parent name doesn't count toward the variant's density |
| **Comparison sections and tables** ("X or Y?", "X vs Y") | Each row and column has to name what is being compared | Within the section only |
| **FAQ questions with the game name** ("Is TriPeaks hard?") | That's how people phrase the search, and it's what FAQ results match. Current pages name the game in most questions | Once per question, except comparison questions that need it twice ("Is Mahjong Solitaire the same as Mahjong?"); the answers say "it" or "the game" |
| **An alternative-names sentence** ("TriPeaks, Tri Peaks, Three Peaks, Triple Peaks and Tri Towers are the same game") | Every name is real, and players search for each one | Once per page; only names actually in use; no invented spellings |
| **Two names in the title or description**, such as "Golfkabal (Golf Solitaire)" | It covers the local and the English search | Two names at most |
| **Fixed interface labels** (**Undo**, **Hint**, "King–Ace: on", the counter name) | They have to match the screen exactly | None |
| **Card sequences and examples** (5, 6, 7, 6, 5) reused across pages | They're examples of a rule, not copy | Different surrounding sentences |
| **The same fact on sibling pages**, such as the Golf layout on the Golf, Putt Putt and guide pages | Each page has to stand alone, and the rules are the rules | The fact may repeat; the wording may not (section 7's 25% applies) |
| **The same fact in the body and the FAQ** | FAQ answers are read on their own in search results | Written differently, never copied |
| **Short standard FAQ answers** across game pages ("Is it free?") | There's only one honest answer | One or two sentences, reworded per game, naming the game where it fits |
| **Translations of the same page** | Language versions linked with hreflang are not duplicates | Must be real translations (section 12), not English copies |
| **Keyword in guide H2s** ("How to set up X", "X strategy") | Those are the headings people search for | About half, never all |
| **H1 equal to the title** on guides | The current pattern, and the title is already the guide's natural headline | Guides only; game pages keep a different H1 |

**Never an exception**
- The keyword in two sentences in a row when a pronoun would read better.
- The keyword squeezed into image `alt` text, link titles or table cells where it isn't the subject.
- A paragraph copied word for word between two pages in the same language.
- Names nobody searches for, added only to match more queries.
- Density over the limit with no row in the table above to explain it.

## 9. Using keywords and content to rank

**Should**
- **Cover every intent on the right page**, using the outlines in section 1: the game page covers
  playing, short rules, tips, variants and why deals can't be won; the guide covers setup, full
  rules, scoring, strategy, history and related games.
- **FAQ for question searches:** 5–8 questions written the way people ask them in that language
  ("Can you put a King on an Ace in TriPeaks?", "Is Golf Solitaire hard?", "Is it free?"). One
  question compares the game with its closest relative.
- **Tables and lists:** rules as a bullet list, setup as a numbered list, variants in a comparison
  table. These are what search engines lift into answer boxes.
- **Long-tail names:** every alternative name and common misspelling that players actually use
  appears at least once (one sentence, not a list).
- **Internal links with descriptive anchors** as in section 1: game page ↔ guide, 2–3 related games,
  and one line on a related page in each language for every new game.
- **Images:** layout figures have a localized `alt` (what is shown, with the keyword once) and a
  localized caption.
- **Freshness:** update a guide's `published` date when it is materially rewritten.
- **Trust:** rules match the game as actually played on the site (default settings, how many times
  you go through the stock, scoring), and history is accurate.

## 10. New game or new language: wiring

**Must**, so the baseline in section 1 applies:
- `translatedTo` in `src/lib/games.ts` includes the language (game entry and any variant entries).
- The language's content files are imported and merged in `src/i18n/content/index.ts`.
- `ui-<lang>.ts` has the `games`, `guideGame` and `guides` entries, the figures, and any interface
  text the game needs (tabs, counters, settings).
- The hub descriptions and one related page in that language mention the new game.

## 11. Technical

**Must** (normally automatic, see section 1; confirm on the built page)
- `<html lang>` and `og:locale` are right for the language (Norwegian is `nb` / `nb_NO`).
- The canonical link is the page's own URL.
- hreflang lists every language the page exists in plus `x-default`, and every listed page links
  back.
- Open Graph (`og:title`, `og:description`, `og:url` = canonical, `og:image`, `og:locale`) and
  `twitter:card` are present.
- The structured data types match section 1.
- The page is in `sitemap.xml` and has no `noindex`.
- No broken internal links anywhere in `out/`.
- The page is reachable from the menu, game list or guides hub of its language.
- Interface text (buttons, counters, tabs, aria labels) is localized; no English left in the game.

## 12. Localization quality

**Must**
- Keep the tone of the existing locale files: informal "you" in the language's own form (tú, du,
  je, ty), or the polite neutral style for ja, ko and zh.
- Use the card and table terms already in that language's files (stock, waste, foundations, columns,
  card names) and that language's quotation marks.
- Write it natively rather than translating the English word for word. Examples, idioms and the
  order of card names (suit first or rank first) follow the language.
- Interface labels mentioned in the text (**Undo**, **Hint**, counter names) are spelled exactly as
  the game shows them.

**Should**
- Counter labels fit on a 360px phone without being cut off.

## 13. Primary keywords in use

The game names each language uses today (from `guideGame` in `src/i18n/ui-<lang>.ts`). New games
follow the pattern of their row.

| Lang | Klondike | Spider | FreeCell | Pyramid | TriPeaks | Golf | Hearts | Mahjong |
|---|---|---|---|---|---|---|---|---|
| en | Solitaire | Spider Solitaire | FreeCell | Pyramid Solitaire | TriPeaks Solitaire | Golf Solitaire | Hearts | Mahjong Solitaire |
| es | Solitario | Solitario Spider | FreeCell | Solitario Pirámide | Solitario TriPeaks | Solitario Golf | Corazones | Mahjong Solitario |
| pt | Paciência | Paciência Spider | FreeCell | Paciência Pirâmide | Paciência TriPeaks | Paciência Golf | Copas | Mahjong Solitário |
| de | Solitär | Spider Solitär | FreeCell | Pyramide Solitär | TriPeaks Solitär | Golf Solitär | Hearts | Mahjong Solitär |
| fr | Solitaire | Spider Solitaire | FreeCell | Solitaire Pyramide | Solitaire TriPeaks | Solitaire Golf | Dame de pique | Mahjong Solitaire |
| it | Solitario | Solitario Spider | FreeCell | Solitario Piramide | Solitario TriPeaks | Solitario Golf | Cuori | Mahjong Solitario |
| ja | ソリティア | スパイダーソリティア | フリーセル | ピラミッド | トライピークス | ゴルフ ソリティア | ハーツ | 麻雀ソリティア |
| ko | 솔리테어 | 스파이더 카드놀이 | 프리셀 | 피라미드 | 트라이픽스 | 골프 솔리테어 | 하트 | 마작 솔리테어 |
| zh | 纸牌接龙 | 蜘蛛纸牌 | 空当接龙 | 金字塔纸牌 | 三峰纸牌 | 高尔夫纸牌 | 红心大战 | 麻将连连看 |
| zh-tw | 接龍 | 蜘蛛接龍 | 新接龍 | 金字塔接龍 | 三峰接龍 | 高爾夫接龍 | 傷心小棧 | 麻將連連看 |
| pl | Pasjans | Pasjans Pająk | FreeCell | Pasjans Piramida | Pasjans TriPeaks | Pasjans Golf | Kierki | Mahjong |
| nl | Patience | Spider Solitaire | FreeCell | Piramide Patience | TriPeaks Patience | Golf Patience | Hartenjagen | Mahjong |
| cs | Solitaire | Pavouk | FreeCell | Pyramida | TriPeaks | Golf Solitaire | Srdce | Mahjong |
| no | Kabal | Edderkoppkabal | FreeCell | Pyramidekabal | TriPeaks-kabal | Golfkabal | Hjerter | Mahjong |

Spades is "Spades" everywhere except ja スペード, ko 스페이드 and zh/zh-tw 黑桃王. Putt Putt keeps its
English name, with the language's game word where the row uses one (Pasjans Putt Putt, Putt Putt
Patience, Putt Putt-kabal).

---

## Report template

Copy for each review, one row per page.

```
SEO check: <what changed>, <languages>, <date>

Keyword research
- <lang>: primary "<keyword>" (pattern: local / English + local word / English), secondary: <...>
  why: <what players and local sites use>

| Page | Title w | Desc w | KW title/desc/H1/lead | Length (target) | Density | Repeats | Spam | Tech | Notes |
|---|---|---|---|---|---|---|---|---|---|
| nl/golf-solitaire | 46 | 158 | ✓✓✓✓ | 1,172 w (700) | 2.6% | none | none | ✓ | |

Exceptions used (section 8): <page: case, e.g. "nl/putt-putt-solitaire: variant page, parent name excluded from density">
Fixed during review: <...>
Left as is, with reason: <...>
```
