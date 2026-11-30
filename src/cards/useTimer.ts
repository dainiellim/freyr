"use client";

import { useEffect, useRef, useState } from "react";

/** Seconds elapsed while `running` is true. Changing `resetKey` zeroes it; `from` carries on a clock stopped earlier. */
export function useTimer(running: boolean, resetKey: unknown, from = 0) {
  const [seconds, setSeconds] = useState(from);
  const key = useRef(resetKey);

  useEffect(() => {
    if (key.current === resetKey) return;
    key.current = resetKey;
    setSeconds(0);
  }, [resetKey]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return seconds;
}

export function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
