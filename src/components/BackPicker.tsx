"use client";

import { CARD_BACKS, backImage, setCardBack, useCardBack } from "@/cards";
import LogoSwitch from "./LogoSwitch";
import { useUi } from "@/i18n/LocaleProvider";

/** A dialog of card backs to choose from, with or without the logo. Remembered in this browser. */
export default function BackPicker({ onClose }: { onClose: () => void }) {
  const { id: current, logo } = useCardBack();
  const ui = useUi();
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog back-picker" role="dialog" aria-modal="true" aria-labelledby="back-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dialog-close" onClick={onClose} aria-label={ui.table.close}>×</button>
        <p id="back-title" className="dialog-title">{ui.pickers.cardBack}</p>
        <div className="back-grid">
          {CARD_BACKS.map((b) => (
            <button
              key={b.id}
              type="button"
              className="back-choice"
              aria-pressed={b.id === current}
              title={ui.pickers.backs[b.id] ?? b.name}
              onClick={() => {
                setCardBack(b.id);
                onClose();
              }}
            >
              <img src={backImage(b.id, logo)} alt={ui.pickers.backs[b.id] ?? b.name} width={64} />
            </button>
          ))}
        </div>
        <div className="back-logo"><LogoSwitch className="on-light" /></div>
      </div>
    </div>
  );
}
