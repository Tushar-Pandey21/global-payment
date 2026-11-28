/**
 * Build step 3/3 — runs after the client build (dist/) and server build (dist-server/).
 *
 * 1. Reads every route from src/router.tsx (via the server bundle)
 * 2. Renders each one to static HTML  → dist/<path>/index.html
 * 3. Renders the "*" route            → dist/404.html
 * 4. Writes dist/sitemap.xml and dist/robots.txt
 * 5. Deletes dist-server/ so dist/ is the only thing you upload
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");

const { render, routes, siteConfig } = await import(
  pathToFileURL(path.join(serverDir, "entry-server.js")).href
);

const siteUrl = (process.env.SITE_URL || siteConfig.url).replace(/\/+$/, "");

// Vercel previews should not be indexed by Google (the real site is on cPanel).
// Set ALLOW_INDEXING=true on Vercel if it ever becomes the production host.
const isVercel = !!process.env.VERCEL;
const allowIndexing = process.env.ALLOW_INDEXING
  ? process.env.ALLOW_INDEXING === "true"
  : !isVercel;

// ---------------------------------------------------------------- collect paths

const joinPath = (base, segment) =>
  ("/" + [base, segment].filter(Boolean).join("/")).replace(/\/+/g, "/")
    .replace(/(.)\/$/, "$1");

/** Walk the route tree and return [{ path, handle chain }] for every page. */
async function collectPages(routeList, parentPath = "", parentHandles = []) {
  const pages = [];

  for (const route of routeList) {
    const handles = [...parentHandles, route.handle];
    const fullPath = route.index
      ? parentPath || "/"
      : joinPath(parentPath, route.path ?? "");
    const isDynamic = /[:*?]/.test(route.path ?? "");

    if (route.path === "*" || route.path?.endsWith("/*")) continue; // handled as 404.html

    if (isDynamic) {
      if (typeof route.handle?.prerender === "function") {
        const urls = await route.handle.prerender();
        for (const url of urls) pages.push({ path: url, handles });
      } else {
        console.warn(
          `  ⚠ Skipping dynamic route "${fullPath}" — add handle.prerender to list its URLs.`,
        );
      }
      continue; // children of dynamic routes need their own prerender lists
    }

    const isPage = route.index || !route.children?.length;
    if (isPage && (route.element || route.Component || route.lazy)) {
      pages.push({ path: fullPath || "/", handles });
    }

    if (route.children) {
      pages.push(...(await collectPages(route.children, fullPath, handles)));
    }
  }

  return pages;
}

const pages = await collectPages(routes);
const unique = [...new Map(pages.map((p) => [p.path, p])).values()];

// ---------------------------------------------------------------- render

let template = await fs.readFile(path.join(distDir, "index.html"), "utf-8");

// Preload the heading font (the hero headline is the LCP element), so it
// doesn't wait for the CSS to be parsed before the font starts downloading.
const assetFiles = await fs.readdir(path.join(distDir, "assets"));
const fontPreloads = assetFiles
  .filter((f) => /^bricolage-grotesque-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) =>
    `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`
  )
  .join("");
template = template.replace("</head>", `${fontPreloads}</head>`);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function buildPage(result, urlPath) {
  const { html, hydrationScript, meta } = result;
  const url = siteUrl + (urlPath === "/" ? "/" : urlPath);
  const noindex = meta.noindex || !allowIndexing;

  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(siteConfig.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  return template
    .replace(/<html[^>]*>/, `<html lang="${esc(siteConfig.lang)}">`)
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace(
      /<div id="root"><\/div>/,
      () => `<div id="root">${html}</div>${hydrationScript}`,
    );
}

async function writeHtml(file, content) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
}

console.log(`\nPre-rendering ${unique.length} page(s) for ${siteUrl}`);

const sitemapEntries = [];

for (const page of unique) {
  const result = await render(page.path);
  if (result.redirect) {
    console.warn(`  ⚠ ${page.path} redirects to ${result.redirect} — skipped`);
    continue;
  }

  const outFile = page.path === "/"
    ? path.join(distDir, "index.html")
    : path.join(distDir, page.path.replace(/^\//, ""), "index.html");

  await writeHtml(outFile, buildPage(result, page.path));
  console.log(`  ✓ ${page.path.padEnd(30)} ${result.meta.title}`);

  const leaf = page.handles.at(-1) ?? {};
  const excluded = leaf.sitemap === false ||
    page.handles.some((h) => h?.noindex);
  if (!excluded) sitemapEntries.push({ path: page.path, ...leaf.sitemap });
}

// 404 page — rendered from the "*" route
const notFound = await render("/__404__");
await writeHtml(path.join(distDir, "404.html"), buildPage(notFound, "/404"));
console.log(`  ✓ ${"404.html".padEnd(30)} ${notFound.meta.title}`);

// ---------------------------------------------------------------- sitemap + robots

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${
  sitemapEntries
    .map(
      (e) =>
        `  <url>
    <loc>${esc(siteUrl + (e.path === "/" ? "/" : e.path))}</loc>
    <lastmod>${today}</lastmod>${
          e.changefreq ? `\n    <changefreq>${e.changefreq}</changefreq>` : ""
        }${
          e.priority !== undefined
            ? `\n    <priority>${Number(e.priority).toFixed(1)}</priority>`
            : ""
        }
  </url>`,
    )
    .join("\n")
}
</urlset>
`;
await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemap);

const robots = allowIndexing
  ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`;
await fs.writeFile(path.join(distDir, "robots.txt"), robots);

console.log(`  ✓ sitemap.xml (${sitemapEntries.length} URLs)`);
console.log(
  `  ✓ robots.txt (${
    allowIndexing ? "indexing allowed" : "indexing BLOCKED — preview build"
  })`,
);

await fs.rm(serverDir, { recursive: true, force: true });
console.log(`\nDone → upload the contents of dist/\n`);
