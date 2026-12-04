import type { Metadata } from "next";
import { alternates } from "@/i18n/locales";
import { AllGames } from "@/components/GameLists";

export const metadata: Metadata = {
  title: "All Games – Free Solitaire, Card Games and Mahjong",
  description: "Every free game on Zolitaire: Solitaire Turn 1 and Turn 3, Spider, FreeCell, Pyramid, TriPeaks, Golf, Spades, Hearts and Mahjong. No download or sign-up.",
  alternates: alternates("en", "/all-games"),
};

export default function Page() {
  return <AllGames locale="en" h1="All Games" lede="Every game is free and plays right in your browser, with no download and no sign-up." />;
}
