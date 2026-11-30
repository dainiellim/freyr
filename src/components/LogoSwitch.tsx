"use client";

import { setBackLogo, useCardBack } from "@/cards";
import { useUi } from "@/i18n/LocaleProvider";

/** "Logo": a switch for the Zolitaire badge on the card backs, on by default. Remembered in this browser. */
export default function LogoSwitch({ className = "" }: { className?: string }) {
  const { logo } = useCardBack();
  const { table: t } = useUi();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={logo}
      className={`switch ${className}`}
      onClick={() => setBackLogo(!logo)}
      title={logo ? t.logoHide : t.logoShow}
    >
      <span className="switch-track" aria-hidden><span className="switch-thumb" /></span>
      <span className="switch-label">{t.logo}</span>
    </button>
  );
}
