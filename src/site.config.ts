/**
 * Global site settings.
 * Per-page titles/descriptions live in src/router.tsx (`handle`).
 */
export const siteConfig = {
  /** Production URL — used for the sitemap, canonical links and og:url. No trailing slash.
   *  Can be overridden at build time with the SITE_URL environment variable. */
  url: "https://nixafin.com",

  /** Site name, used in the title template and og:site_name. */
  name: "NixaFin",

  /** `%s` is replaced by the page title. A page can opt out with `absoluteTitle: true`. */
  titleTemplate: "%s | NixaFin",

  /** Used when a route has no title of its own. */
  defaultTitle: "NixaFin | Cross-Border Payments",

  /** Used when a route has no description of its own. */
  defaultDescription:
    "Send, collect and pay out across borders with NixaFin. See your quote before you confirm.",

  /** HTML lang attribute. */
  lang: "en",
} as const;
