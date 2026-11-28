import type { Params, RouteObject } from "react-router";
import { siteConfig } from "./site.config";

export type ChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

/** Everything you can put in a route's `handle`. All fields are optional. */
export interface RouteHandle {
  /**
   * Page title. Goes through `siteConfig.titleTemplate` unless `absoluteTitle` is true.
   * For dynamic routes, pass a function of the URL params, e.g. `({ slug }) => ...`.
   */
  title?: MetaValue;
  /** Use `title` as-is, without the template. */
  absoluteTitle?: boolean;
  /** Meta description. Can also be a function of the URL params. */
  description?: MetaValue;
  /** Adds <meta name="robots" content="noindex"> and removes the page from the sitemap. */
  noindex?: boolean;
  /** Sitemap options, or `false` to leave this page out of the sitemap (it is still pre-rendered). */
  sitemap?: false | { priority?: number; changefreq?: ChangeFreq };
  /**
   * For dynamic routes like `/blog/:slug`: return the concrete URLs to pre-render.
   * Example: `prerender: () => ["/blog/hello-world", "/blog/second-post"]`
   */
  prerender?: () => string[] | Promise<string[]>;
}

export type MetaValue = string | ((params: Params) => string | undefined);

export type AppRoute = RouteObject & {
  handle?: RouteHandle;
  children?: AppRoute[];
};

export interface ResolvedMeta {
  title: string;
  description: string;
  noindex: boolean;
}

export interface MetaMatch {
  handle?: RouteHandle;
  params: Params;
}

const read = (value: MetaValue | undefined, params: Params) =>
  typeof value === "function" ? value(params) : value;

/** Combine the handles of all matched routes; the deepest match wins. */
export function resolveMeta(matches: MetaMatch[]): ResolvedMeta {
  let title: string | undefined;
  let absolute = false;
  let description: string | undefined;
  let noindex = false;

  for (const { handle: h, params } of matches) {
    if (!h) continue;
    const t = read(h.title, params);
    if (t !== undefined) {
      title = t;
      absolute = !!h.absoluteTitle;
    }
    const d = read(h.description, params);
    if (d !== undefined) description = d;
    if (h.noindex) noindex = true;
  }

  return {
    title: title
      ? absolute ? title : siteConfig.titleTemplate.replace("%s", title)
      : siteConfig.defaultTitle,
    description: description ?? siteConfig.defaultDescription,
    noindex,
  };
}
