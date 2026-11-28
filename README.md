# Nixafin website

React 19 + React Router 8 + Vite + Tailwind, **pre-rendered at build time**
(static SSR). Every route becomes a real HTML file, so the `dist/` folder works
on plain cPanel hosting and on Vercel with no Node server.

## Commands

| Command           | What it does                                                                |
| ----------------- | --------------------------------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                                                  |
| `npm run build`   | Type-check → client build → server build → pre-render every route           |
| `npm run preview` | Serve `dist/` exactly like cPanel/Vercel would (real 404s, no SPA fallback) |

## Project structure

```
src/
  components/           Global components, used by more than one page
    header.tsx, footer.tsx, root-layout.tsx
    container.tsx, pill-link.tsx, section-heading.tsx, flag.tsx ...
    amount-input.tsx, quote-summary.tsx, comparison-bars.tsx   (rate blocks)
    faq-accordion.tsx, numbered-step-card.tsx, cta-band.tsx ...
  data/                 Site content: countries, solutions, policies, contact details
  lib/fx.ts             Demo rates and the quote calculation (swap for the live API)
  pages/
    home/               index.tsx stacks the sections; components/ has one file per section
    contact/
    countries/          /countries
    country-detail/     /countries/:slug (one page per country, pre-rendered)
    solutions/          /solutions
    solution-detail/    /solutions/:slug
    policy/             /policies/:slug
    not-found.tsx
  assets/globe.svg      Hero globe illustration (Natural Earth data)
public/flags/           Country flags (flag-icons, MIT)
```

Each page folder has an `index.tsx` that wraps its sections in order and a
`components/` folder with one component per section. Anything used on more than
one page lives in `src/components/`.

Countries, solutions and policies are data-driven: add an entry in `src/data/`
and its page, route, sitemap entry and title are generated automatically.

## Contact form

The contact form posts to [Web3Forms](https://web3forms.com). Copy
`.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY` before building.

## Adding a page

1. Create the component in `src/pages/`.
2. Add it to `src/router.tsx`:

```tsx
{
  path: "services",
  element: <Services />,
  handle: {
    title: "Our Services",          // → "Our Services | Nixafin"
    description: "What we offer.",
    sitemap: { priority: 0.8, changefreq: "monthly" },
  },
},
```

That's it — the page is pre-rendered, added to `sitemap.xml`, and gets its
title/meta tags.

### `handle` options

| Option          | Effect                                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `title`         | Page title, passed through `titleTemplate` in `src/site.config.ts`. Can be a function of the URL params for dynamic routes |
| `absoluteTitle` | Use `title` as-is, without the template                                                                                    |
| `description`   | Meta description (also used for Open Graph)                                                                                |
| `noindex`       | Adds `noindex` meta and leaves the page out of the sitemap                                                                 |
| `sitemap`       | `{ priority, changefreq }`, or `false` to leave out of the sitemap                                                         |
| `prerender`     | For dynamic routes like `blog/:slug` — return the URLs to generate                                                         |

Global settings (domain, site name, title template, defaults) are in
`src/site.config.ts`.

## Deploying to cPanel

1. `npm run build`
2. Upload the **contents** of `dist/` (including the hidden `.htaccess`) to
   `public_html/`.

The `.htaccess` serves clean URLs (`/about`), redirects trailing slashes, uses
`404.html` for unknown pages and sets caching headers. In cPanel's File Manager,
enable _Settings → Show Hidden Files_ to see it.

## Deploying to Vercel (preview)

Import the repo — `vercel.json` already sets the build command and output
folder. Builds on Vercel automatically get `noindex` + a `Disallow: /`
robots.txt so Google doesn't index the preview as a duplicate of the real site.
Set `ALLOW_INDEXING=true` in Vercel's environment variables if Vercel ever
becomes the production host.

## Environment variables (optional, build time)

- `SITE_URL` — overrides `siteConfig.url` (sitemap, canonical, og:url)
- `ALLOW_INDEXING` — `true`/`false` to force robots behaviour

## Notes

- `window`, `document` and `localStorage` don't exist during pre-rendering. Use
  them only inside `useEffect` or event handlers.
- Content is baked in at build time. Rebuild and re-upload after content
  changes.

## Home: corridor section (section 3)

`src/pages/home/components/corridor-section.tsx` lets visitors pick two
countries. Two circles with a landmark from each country slide together, and the
fees, timing and an amount calculator for that pair show underneath.

Landmarks live in `src/data/landmarks.tsx`, one per flag code, each with an
original illustration. To use a real photo instead, drop it in
`public/landmarks/` and set `photo: "/landmarks/your-file.jpg"` on that entry.
Pick photos with the landmark centred; they're cropped to a circle.

## Home: film (section 2)

The film plays muted, full width, on a loop. Replace
`public/media/nixafin-film.mp4` (1080p), `nixafin-film-720.mp4` (phones and
tablets) and `nixafin-film-poster-sm.jpg` to update it. The film only downloads
when a visitor scrolls near it.
