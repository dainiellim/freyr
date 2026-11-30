"use client";

import { useSyncExternalStore } from "react";
import { setSoundOn, soundOn, subscribeSound } from "@/cards";
import { useUi } from "@/i18n/LocaleProvider";

/** Sound starts off; this turns it on, and the choice is remembered. */
export default function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, soundOn, () => false);
  const { table: t } = useUi();
  const label = on ? t.soundOff : t.soundOn;
  return (
    <button type="button" className="sound-toggle" aria-pressed={on} aria-label={label} title={label} onClick={() => setSoundOn(!on)}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" />
        {on ? <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10" /> : <path d="M13.5 7.5l4 5M17.5 7.5l-4 5" />}
      </svg>
    </button>
  );
}
