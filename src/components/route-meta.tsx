import { useEffect } from "react";
import { useLocation, useMatches } from "react-router";
import { resolveMeta, type RouteHandle } from "../route-meta";
import { siteConfig } from "../site.config";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/**
 * Keeps <title> and meta tags in sync during client-side navigation.
 * (The first page load already has them baked into the pre-rendered HTML.)
 */
export default function RouteMeta() {
  const matches = useMatches();
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveMeta(
      matches.map((m) => ({
        handle: m.handle as RouteHandle | undefined,
        params: m.params,
      })),
    );
    const url = siteConfig.url + pathname;

    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (meta.noindex) setMeta("name", "robots", "noindex");
    else robots?.remove();

    const canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical) canonical.href = url;
  }, [matches, pathname]);

  return null;
}
