import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/**
 * Static export: `next build` writes plain HTML to out/, which Cloudflare serves as-is.
 * `next dev` works in .next-dev, so running a build never breaks a running dev server.
 */
export default (phase) => ({
  output: "export",
  trailingSlash: false,
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  // One 404 page for every language: each language has its own root layout, so there's no
  // single root layout for app/not-found to sit in.
  experimental: { globalNotFound: true },
});
