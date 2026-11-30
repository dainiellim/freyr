"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * Renders children only in the browser. Games deal a random hand on first render,
 * which can never match a server render.
 */
export default function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? children : fallback;
}
