import type { ReactNode } from "react";
import type { Faq } from "@/components/GamePage";

/**
 * One translated page. `title` is the <title> before " | Zolitaire" (at most 48 characters, so
 * the whole thing fits in 60); `description` is 110 to 160 characters.
 */
export interface PageText {
  title: string;
  description: string;
  /** Game pages: the game's name for structured data. */
  name?: string;
  /** Guides, All Games and the Guides page: the h1, when it differs from the title. */
  h1?: string;
  /** All Games and the Guides page: the line under the h1. */
  lede?: string;
  faq?: Faq[];
  /** Guides: when this translation went up (YYYY-MM-DD), for the Article's datePublished. */
  published?: string;
  /** The article (game pages, guides) or the whole page (About, Privacy, Terms). */
  body?: ReactNode;
}

/** A language's pages, keyed by English path ("/", "/freecell", "/guides/how-to-play-freecell"). */
export type Content = Record<string, PageText>;
