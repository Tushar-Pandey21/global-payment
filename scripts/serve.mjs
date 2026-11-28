/**
 * `npm run preview` — serves dist/ the same way cPanel (.htaccess) and Vercel do:
 *   /about        → dist/about/index.html
 *   /about/       → 301 to /about
 *   unknown URLs  → dist/404.html with status 404
 * No SPA fallback, so you see exactly what production will serve.
 */
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const dist = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../dist",
);
const port = Number(process.env.PORT) || 4173;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function tryFile(file) {
  try {
    if ((await fs.stat(file)).isFile()) return file;
  } catch {}
  return null;
}

http
  .createServer(async (req, res) => {
    const { pathname, search } = new URL(req.url, "http://x");

    if (pathname.length > 1 && pathname.endsWith("/")) {
      res.writeHead(301, { Location: pathname.replace(/\/+$/, "") + search });
      return res.end();
    }

    const target = path.join(dist, decodeURIComponent(pathname));
    if (!target.startsWith(dist)) return res.writeHead(403).end();

    let file = (await tryFile(target)) ||
      (await tryFile(path.join(target, "index.html")));
    let status = 200;
    if (!file) {
      file = path.join(dist, "404.html");
      status = 404;
    }

    const type = types[path.extname(file)] || "application/octet-stream";
    let body = await fs.readFile(file);
    const headers = { "Content-Type": type };
    // Compress text like cPanel (mod_deflate) and Vercel do in production.
    const compressible = /^(text\/|application\/(json|xml)|image\/svg)/.test(
      type,
    );
    if (compressible && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
      body = gzipSync(body);
      headers["Content-Encoding"] = "gzip";
      headers["Vary"] = "Accept-Encoding";
    }
    res.writeHead(status, headers);
    res.end(body);
  })
  .listen(
    port,
    () => console.log(`Previewing dist/ at http://localhost:${port}`),
  );
