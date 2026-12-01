"use client";

import VariantTabs from "@/components/VariantTabs";
import { useLocalePath, useUi } from "@/i18n/LocaleProvider";
import type { DrawCount } from "./logic";

/** Turn 1 and Turn 3 each have their own page; the tabs link between them. */
export function DrawTabs({ drawCount }: { drawCount: DrawCount }) {
  const { table: t } = useUi();
  const p = useLocalePath();
  return (
    <VariantTabs
      label={t.draw}
      tabs={[
        { label: t.turn1, href: p("/"), current: drawCount === 1 },
        { label: t.turn3, href: p("/solitaire-turn-3"), current: drawCount === 3 },
      ]}
    />
  );
}
