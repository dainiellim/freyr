"use client";

import { useEffect, useState } from "react";
import { withRef } from "@/lib/ref";
import { onGameReady } from "@/lib/gameReady";
import { useUi } from "@/i18n/LocaleProvider";

/**
 * A small banner in the header, between the logo and the games, for the owner's other game
 * sites. One at a time, changing every 20 to 30 seconds. Hidden where the header has no room.
 *
 * It waits until the page's game has loaded its pictures (or, on a page with no game, until the
 * page has loaded), so it and its fonts never compete with the cards. Its space in the header is
 * kept from the start, so nothing moves when it appears.
 */
/**
 * Each banner is drawn in its own site's colours, the same as the shared "more games" banners
 * on those sites: 2048's pastel cream and brown, Snake's LCD green, PlayWords' soft blue-grey,
 * Just Play Cards' green table.
 */
const PROMOS = [
  { id: "tiles", name: "Just Play 2048", url: "https://justplay2048.com", badge: "2048" },
  { id: "snake", name: "Just Play Snake", url: "https://justplaysnake.net", badge: "S" },
  { id: "playwords", name: "PlayWords", url: "https://playwords.org", badge: "" },
  { id: "cards", name: "Just Play Cards", url: "https://justplaycards.net", badge: "A♠" },
];

/** 20 to 30 seconds. */
const nextDelay = () => 20000 + Math.random() * 10000;

/** How long the old banner takes to fade out before the next one fades in (CSS .promo). */
const FADE = 350;

export default function HeaderPromo() {
  const ui = useUi();
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let idle = 0;
    const hasIdle = typeof window.requestIdleCallback === "function";
    const show = () => {
      // Once the browser has a quiet moment, so it doesn't land in the middle of the deal.
      // (Safari has no requestIdleCallback: a short timeout there.)
      idle = hasIdle ? requestIdleCallback(() => setShown(true), { timeout: 1500 }) : window.setTimeout(() => setShown(true), 300);
    };
    const cancelIdle = () => (hasIdle ? cancelIdleCallback(idle) : window.clearTimeout(idle));
    if (document.querySelector(".table-frame")) {
      const cancel = onGameReady(show);
      return () => {
        cancel();
        cancelIdle();
      };
    }
    if (document.readyState === "complete") show();
    else window.addEventListener("load", show, { once: true });
    return () => {
      window.removeEventListener("load", show);
      cancelIdle();
    };
  }, []);

  useEffect(() => {
    // Start on a random one, so returning visitors see them all.
    setI(Math.floor(Math.random() * PROMOS.length));
  }, []);

  // It stays still; only the change between banners is animated: fade out, swap, fade in.
  useEffect(() => {
    let swap: ReturnType<typeof setTimeout>;
    const t = setTimeout(() => {
      setLeaving(true);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % PROMOS.length);
        setLeaving(false);
      }, FADE);
    }, nextDelay());
    return () => {
      clearTimeout(t);
      clearTimeout(swap);
    };
  }, [i]);

  if (!shown) return <aside className="header-promo" aria-hidden />;
  const p = PROMOS[i];
  return (
    <aside className="header-promo" aria-label={ui.promo.label}>
      <a key={p.url} href={withRef(p.url)} target="_blank" rel="noopener" className={`promo promo-${p.id} ${leaving ? "is-leaving" : ""}`}>
        {p.badge && <span className="promo-badge" aria-hidden>{p.id === "snake" ? <PixelSnake /> : p.badge}</span>}
        <span className="promo-text">
          {p.id === "playwords" ? (
            // PlayWords' name as letter tiles, as on the site: PLAY in blue, WORDS in green.
            <strong className="pw-tiles" aria-label={p.name}>
              {[..."PLAY"].map((c, k) => <i key={`p${k}`} className="pw-play">{c}</i>)}
              {[..."WORDS"].map((c, k) => <i key={`w${k}`} className="pw-words">{c}</i>)}
            </strong>
          ) : (
            <strong>{p.name}</strong>
          )}
          <span>{ui.promo.tags[p.id as keyof typeof ui.promo.tags]}</span>
        </span>
        <span className="promo-go" aria-hidden>{ui.promo.play}</span>
      </a>
    </aside>
  );
}

/** Snake's badge: a pixel snake in the shape of a J, chasing a dot. */
function PixelSnake() {
  return (
    <svg width="20" height="18" viewBox="0 0 10 9" aria-hidden>
      {/* A J-shaped snake (J for Just Play Snake): down the right, round the bottom and up, its head chasing a dot. */}
      <path d="M6 1h2v6H6zM2 5h4v2H2zM2 3.5h2v1.5H2z" fill="currentColor" shapeRendering="crispEdges" />
      <rect x="2.45" y="1.3" width="1.1" height="1.1" fill="currentColor" shapeRendering="crispEdges" />
    </svg>
  );
}
