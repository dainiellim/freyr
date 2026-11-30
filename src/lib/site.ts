export const SITE = {
  name: "Zolitaire",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://zolitaire.io").replace(/\/$/, ""),
  domain: "zolitaire.io",
};

/** Absolute URL for a path on this site. */
export const abs = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;
