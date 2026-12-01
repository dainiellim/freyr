import type { Card } from "@/cards";
import type { Ui } from "./ui-en";

/** A card's name in `ui`'s language: "Queen of spades", "Pik-Dame", "Dama de espadas". */
export const cardName = (ui: Ui, card: Pick<Card, "rank" | "suit">) => ui.cards.name(ui.cards.ranks[card.rank], ui.cards.suits[card.suit]);

/** A Mahjong tile's name, for screen readers: "5 of Dots", "East wind". */
export const tileName = (ui: Ui, kind: string) => ui.tiles.honours[kind] ?? ui.tiles.name(kind[1], ui.tiles.suits[kind[0]]);

/** A card-table character's name in `ui`'s language: "Robert", "ロバート", "로버트". */
export const characterName = (ui: Ui, c: { id: string; name: string }) => ui.pickers.names[c.id] ?? c.name;
