import type { Metadata } from "next";
import { alternates, openGraph } from "@/i18n/locales";
import { GuideHub } from "@/components/GameLists";

const DESCRIPTION =
  "Step-by-step guides to Solitaire, Spider, FreeCell, Pyramid, TriPeaks, Golf, Spades, Hearts and Mahjong: setup, rules, scoring and strategy.";

export const metadata: Metadata = {
  title: "How to Play: Card Game Guides",
  description: DESCRIPTION,
  alternates: alternates("en", "/guides"),
  openGraph: openGraph("en", "/guides", { title: "How to Play: Card Game Guides", description: DESCRIPTION }),
};

export default function Page() {
  return (
    <GuideHub
      locale="en"
      h1="How to play: guides"
      lede="Rules, setup, scoring and strategy for every game on Zolitaire, from your first deal to winning more often."
      description={DESCRIPTION}
    />
  );
}
