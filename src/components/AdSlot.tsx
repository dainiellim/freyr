"use client";

import { useEffect } from "react";

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * One ad unit. Until NEXT_PUBLIC_ADSENSE_CLIENT (and a slot id) are set it renders nothing in
 * production and a labelled placeholder in development, so the layout can be checked.
 */
export default function AdSlot({ slot }: { slot?: string }) {
  useEffect(() => {
    if (!CLIENT || !slot) return;
    try {
      ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle ||= []).push({});
    } catch {}
  }, [slot]);

  if (!CLIENT || !slot) {
    return null;
  }
  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", width: "100%", height: "100%" }}
      data-ad-client={CLIENT}
      data-ad-slot={slot}
      data-ad-format="vertical"
      data-full-width-responsive="false"
    />
  );
}
