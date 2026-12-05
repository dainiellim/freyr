# SEO spam criteria

**Last updated:** 2026-12-05

Supporting criteria for [SEO checking](seo-checking.md). Use this list during an SEO check or audit
of a page, a batch of translations or the whole site. It is not a rule set every change must follow:
the day-to-day rules live in `seo-checking.md` (section 8 covers spam flags).

Based on Google's spam policies, its generative AI guidance and the Search Quality Rater Guidelines.
See [Sources](#sources) at the end for what each point rests on and what was checked. Update this file,
and the date above, when Google's guidance changes.

## 1. Content originality and scaling (highest priority)

- **No boilerplate swaps (scaled content abuse).** Pages where only the game name or variant changes
  and the surrounding text is 70–90% identical are a flag. Each URL needs its own rules, tips or data.
  - Here: variant pages (`/freecell-1-cell`, `/spider-solitaire-2-suits`, `/solitaire-turn-3` and so
    on) need their own substance; rules belong on the main game page. `npm run dup-audit` helps find
    repeated text.
- **Demonstrable human effort and value** (Rater Guidelines section 4.6.6; 4.6.5 covers scaled content). Pages must not
  read like an unedited summary of other search results. Include details specific to this build:
  controls, scoring, edge-case rules, strategy tips.
- **No multi-domain template cloning.** Don't copy the same page templates and text across domains to
  target the same keywords twice. Each site keeps its own positioning, copy and layout.
  - Here: Zolitaire and justplaycards.net both offer card games. Check that their game pages and
    guides don't share copy.
- **No doorway pages.** Every indexed URL must be a useful destination on its own, never a thin page
  that only funnels clicks to a main game page.
- **No unedited scraping or raw translation.** Translated pages (zh, zh-tw and the rest) must be
  adapted and localized, not raw machine-translated or spun copies of another site.

## 2. Metadata and structure

- **Metadata gets the same review as page copy.** Google's generative AI guidance says the accuracy
  review "also applies to metadata like `<title>` elements, meta description elements, structured data,
  and alternate texts for images".
- **Title and meta description accuracy.** The `<title>` and meta description must match what is on the
  page: no clickbait, no game modes or features that aren't visibly implemented.
- **Schema matches the page.** Every field in the JSON-LD and every image `alt` must describe something
  visibly rendered on the page.
  - Here: game pages emit `VideoGame`, `WebApplication` and `FAQPage`; guides emit `Article`,
    `BreadcrumbList` and `FAQPage` (see `seo-checking.md` section 1).
- **No keyword stuffing or hidden text.** Keywords read naturally in headings and body copy. No
  keyword-rich text off-screen, behind a canvas or in zero-opacity CSS.
- **No fake author personas.** No invented biographies or expert credentials to simulate E-E-A-T.
  Deceptive authorship is treated as a "Lowest Quality" signal.
  - Here: the table characters (Robert, Sophie and the rest) are game opponents, not authors. Keep them
    out of bylines and author schema.

## 3. Technical, UX and ads

- **No back-button hijacking** (announced April 13, 2026, enforced from June 15, 2026, under
  "malicious practices"). History scripts, game state routing and third-party ad tags must never insert
  pages into the browser history, trap users or override the Back button. Google acts on the page that
  shows the behavior, wherever the code comes from, so test pages with any ad or third-party script
  loaded.
- **No misleading functionality.** Every button, mode selector or leaderboard on the page must work.
  Broken or dummy UI is a flag.
- **Non-intrusive ads.** Ads never cover the playable area, never look like Play or Start buttons, and
  never set up accidental taps on mobile.
- **Clean link profile.** No automated link building, paid link exchanges or sitewide link rings across
  your own domains. Cross-site promotion stays as user-helpful house banners, not keyword-stuffed text
  links.
  - Here: the header promo and the sister-site list on the About page are the only cross-site links.
    Keep it that way.

## Quick pass/fail test

Run these four on any new page before it goes live. A page fails if any answer is no.

- **Name-hide test.** Hide the game or variant name: is the remaining copy clearly different from its
  sibling pages?
- **DOM-match test.** Does every claim in the `<title>`, meta description, `alt` text and JSON-LD
  visibly appear on the rendered page?
- **Standalone test.** Would a player bookmark or enjoy this exact URL if Google Search didn't exist?
- **Back-button test.** Does Back return straight to the previous page, with no script or ad in the
  way?

## Sources

Checked on 2026-12-05.

**Google, confirmed**
- [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies):
  scaled content abuse, doorway abuse, keyword stuffing, hidden text and link abuse, link spam,
  scraping, misleading functionality, site reputation, expired domain abuse, and back-button hijacking
  under malicious practices (with an FAQ).
- [Guidance on generative AI content on your website](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content):
  the metadata review quoted above; cites Rater Guidelines sections 4.6.5 and 4.6.6. The page shows no
  update date.
- [Introducing a new spam policy for "back button hijacking"](https://developers.google.com/search/blog/2026/04/back-button-hijacking),
  April 13, 2026: enforcement from June 15, 2026; the behavior may come from included libraries or an
  advertising platform.
- [Google Search's guidance about AI-generated content](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content),
  2023: AI is fine as a tool when content is people-first. Not checked.

**Google, not checked**
- [Search Quality Evaluator Guidelines (PDF)](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf):
  sections 4.6.5, 4.6.6 and 5.2.2.
- [Search Console: search quality user report definitions](https://support.google.com/webmasters/answer/13580519).

**Secondary, use with care**
- [Search Engine Roundtable: Google posts FAQs on back button hijacking spam](https://www.seroundtable.com/google-faqs-back-button-hijacking-42601.html),
  November 23, 2026. The FAQ does not say site owners carry blanket responsibility for ad tags: owners
  can keep working with ad platforms, and Google acts only on pages that show the behavior.
- [Search Atlas: Google October 2026 AI content guidance](https://searchatlas.com/blog/google-october-2026-ai-content-guidance-update/),
  November 8, 2026. The source of the "October 1, 2026 update" date, which Google's own page doesn't
  show. Its scoring-system claims don't appear in Google's documentation; don't rely on them.
- [Originality.ai: Google Search Quality Rater Guidelines and AI](https://originality.ai/blog/google-search-quality-rater-guidelines-ai).
  Not checked.
