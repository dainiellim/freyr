# Zolitaire (zolitaire.io)

Free solitaire, game first. Every page opens on a full-screen table. The SEO article (how to play,
strategy, difficulty, Turn 1 vs Turn 3, FAQ, more games) starts below the table, so you scroll to reach it.
The layout follows solitaired.com, solitairex.io and solitairen.com.

Independent of `../freya`: the card engine and the Klondike logic were copied in, not shared.

## Stack

A single Next.js 15 app with a static export (`out/`), plain CSS and no Turborepo, served by Cloudflare Workers static assets.

```
src/app/(en)/            English pages, one folder per keyword page: / (Turn 1), /solitaire-turn-3, /guides, /about…
src/i18n/                languages: locales.ts (paths, hreflang), ui.ts (interface text), LocaleProvider
src/components/GamePage  shared page layout: game, then article + FAQ (FAQPage JSON-LD) + more games
src/components/GameTable full-screen table: title (h1), variant tabs, buttons, status, felt
src/games/<game>/        logic.ts (pure rules, tested) + board component
src/cards/               card engine (deck, drag, undo, sizing, sounds; card art paths in art.ts)
src/lib/games.ts         list of game pages (ready / coming soon) for nav, footer, links, sitemap
public/_redirects        /solitaire-draw-3 and /klondike-turn-3 → /solitaire-turn-3 (301)
```

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # → out/
npx wrangler deploy
npm run guides   # with dev running: re-take the labelled table pictures in public/guides
npm run dup-audit  # after a build: sentences repeated across pages of one language (duplicate-content check)
```

## Deploy (Cloudflare Workers Builds)

`next build` writes plain HTML to `out/`; `wrangler.jsonc` serves it as Workers static assets.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production branch deploy command | `npx wrangler versions upload` |
| Build variable | `NEXT_PUBLIC_SITE_URL=https://zolitaire.io` (no trailing slash; canonical URLs, sitemap, structured data) |
| Build variable | `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` (Google Analytics 4 measurement ID for zolitaire.io) |
| Build variable (later) | `NEXT_PUBLIC_ADSENSE_CLIENT`, `NEXT_PUBLIC_AD_SLOT_RAIL` (AdSense; ads render nothing until set) |

Node comes from `.node-version`. Build variables apply to every branch, so Google Analytics only loads
when `WORKERS_CI_BRANCH` is `main` (`src/components/GoogleAnalytics.tsx`). Also turn on Cloudflare Web
Analytics in the Worker's settings; the privacy policy describes both.

## Languages

Ten languages are live: English (at the root), Spanish, Brazilian Portuguese, German, French, Italian, Japanese,
Korean, Simplified Chinese and Traditional Chinese (`src/i18n/`). Interface text is in `src/i18n/ui.ts`; Japanese,
Korean and Chinese have their own files (`src/i18n/ui-ja.ts`, `ui-ko.ts`, `ui-zh.ts`, `ui-zh-tw.ts`). A language goes live when it is added to `LIVE` in
`src/i18n/locales.ts`; until then the language menu shows it as "coming soon". Every page is translated, guides included.

- `src/app/[locale]/` is the route for `/es`, `/pt`, `/de`, `/fr`, `/it`, `/ja`, `/ko`, `/zh` and `/zh-tw`, at the
  same English slugs (`/es/freecell`, `/ja/guides/how-to-play-freecell`).
- The guides' text is in `src/i18n/content/guides/<code>.tsx`; their pictures keep their English labels (only the
  alt text and captions are translated, in `ui.ts`).
- `src/i18n/content/<code>.tsx` holds each language's page text (titles, descriptions, articles, FAQs), registered
  in `src/i18n/content/index.ts`. Write it for how that language searches, not word for word, and pair the local
  name with the English one in titles, descriptions and opening paragraphs: "Solitario Spider (Spider Solitaire)",
  "Paciência" (pt), "Solitär" (de), "Dame de pique (Hearts)" (fr), "Cuori (Hearts)" (it). Japanese and Chinese
  use full-width brackets with no space: "ハーツ（Hearts）", "红心大战（Hearts）", "傷心小棧（Hearts）"; Korean uses
  ASCII brackets with no space: "하트(Hearts)". Chinese uses the Windows names (纸牌接龙/接龍, 空当接龙/新接龍…).
- Card-table characters' names in Japanese, Korean and Chinese script are in `pickers.names` (`characterName()`).
- Sharing image: one site-wide `public/og.png` (1200×630), set by `openGraph()` in `src/i18n/locales.ts` and the layouts.
- `src/i18n/content/content.test.ts` checks every live language has every page, with a title of at most 48
  characters, a description of 110 to 160 and none repeated (Japanese, Korean and Chinese characters count double).
- To go live: write the language's pages, register them, and add the language to `LIVE`. The sitemap, hreflang
  (pages and sitemap), canonical URLs and Open Graph locales pick it up from there.

## Adding a variant page

1. Add `src/games/<game>/` (logic.ts + board).
2. Add `src/app/<keyword-slug>/page.tsx` using `GamePage`, with its own title, description, article and FAQ.
3. Set `ready: true` in `src/lib/games.ts`.

## To do

- [ ] **More FreeCell-family games**, each its own page with its own article (not a copy of FreeCell's):
  Baker's Game (build down by suit), Eight Off (8 cells, 4 pre-filled, Kings only in empty columns), Seahaven
  Towers (10 columns, by suit), Forecell (cells start full), Challenge FreeCell (Aces and 2s buried), Double
  FreeCell (two decks). FreeCell 1, 2 and 3 cells are done (`/freecell-1-cell`, `-2-cells`, `-3-cells`).
- [ ] **Character avatars:** the owner will download 8 avatars from Flaticon's Spring Avatars pack
  (https://www.flaticon.com/packs/spring-avatars-12) as 512px PNGs. None are in use yet: all 8
  characters keep their drawn portraits until then (one is ready at `public/characters/daniel.webp`,
  not wired in). To add one: resize to a 192px WebP in `public/characters/`, then
  set `image:` on that character in `src/components/Faces.tsx`. Add the pack author to the Flaticon
  credit on the About page.
