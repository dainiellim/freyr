import type { Metadata } from "next";
import Link from "next/link";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = { title: "Page not found | Zolitaire", robots: { index: false } };

/** Any address that isn't a page, in any language. Cloudflare serves it as 404.html. */
export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <div className="page">
        <h1>Page not found</h1>
        <p>That page doesn&apos;t exist. <Link href="/">Play Solitaire</Link> instead.</p>
      </div>
    </RootShell>
  );
}
