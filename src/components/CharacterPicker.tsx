"use client";

import { CHARACTERS } from "./Faces";
import Face from "./Faces";
import { seat, useTable } from "@/games/tricks/table";
import { useUi } from "@/i18n/LocaleProvider";
import { characterName } from "@/i18n/ui-names";

/**
 * A dialog to choose who sits at the card table: one row per seat (left, across, right), each a
 * row of portraits. Picking someone already at the table swaps the two. Takes effect at once and
 * is remembered in this browser.
 */
export default function CharacterPicker({ onClose, across }: { onClose: () => void; across?: string }) {
  const table = useTable();
  const ui = useUi();
  const { pickers: t, table: tt } = ui;
  const nameOf = (c: (typeof CHARACTERS)[number]) => characterName(ui, c);
  const seats = [t.left, across ?? t.across, t.right];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog char-picker" role="dialog" aria-modal="true" aria-labelledby="char-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dialog-close" onClick={onClose} aria-label={tt.close}>×</button>
        <p id="char-title" className="dialog-title">{t.characters}</p>
        {seats.map((label, s) => (
          <div key={label} className="char-row">
            <p className="char-seat">
              {label}: <strong>{nameOf(CHARACTERS.find((c) => c.id === table[s]) ?? CHARACTERS[0])}</strong>
            </p>
            <div className="char-grid" role="radiogroup" aria-label={label}>
              {CHARACTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={table[s] === c.id}
                  className="char-choice"
                  title={`${nameOf(c)}, ${t.about[c.id] ?? c.about}${table.includes(c.id) && table[s] !== c.id ? t.swaps : ""}`}
                  onClick={() => seat(s, c.id)}
                >
                  <Face id={c.id} size={52} />
                  <span>{nameOf(c)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <button type="button" className="btn btn-primary char-done" onClick={onClose}>{t.done}</button>
      </div>
    </div>
  );
}
