import type { AppRoute } from "./route-meta";
import RootLayout from "./components/root-layout";
import { countries, getCountry } from "./data/countries";
import { getPolicy, policies } from "./data/policies";
import { getSolution, solutions } from "./data/solutions";
import NotFound from "./pages/not-found";
import Home from "./pages/home";
import Contact from "./pages/contact";
import Countries from "./pages/countries";
import CountryDetail from "./pages/country-detail";
import Solutions from "./pages/solutions";
import SolutionDetail from "./pages/solution-detail";
import PolicyPage from "./pages/policy";

/**
 * Single source of truth for:
 *  - client-side routing
 *  - pages pre-rendered at build time (one HTML file per route)
 *  - sitemap.xml
 *  - page <title> / description (via `handle`)
 *
 * Add a page: create the component, add an entry below. That's it.
 */
const routes: AppRoute[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        handle: {
          title: "NixaFin | Cross-Border Payments",
          absoluteTitle: true,
          description:
            "Send, collect and pay out across borders with NixaFin. See your quote before you confirm.",
          sitemap: { priority: 1.0, changefreq: "weekly" },
        },
      },
      {
        path: "contact",
        element: <Contact />,
        handle: {
          title: "Contact us",
          description:
            "Get a quote for cross-border payments, or message our team on WhatsApp, by phone or by email.",
          sitemap: { priority: 0.8, changefreq: "monthly" },
        },
      },
      {
        path: "countries",
        element: <Countries />,
        handle: {
          title: "Supported countries",
          description:
            `Send and receive payments in ${countries.length} countries across Asia, the Middle East, Africa, Europe and the Americas.`,
          sitemap: { priority: 0.9, changefreq: "weekly" },
        },
      },
      {
        path: "countries/:slug",
        element: <CountryDetail />,
        handle: {
          title: ({ slug }) => {
            const c = getCountry(slug);
            return c ? `Send money to ${c.name} (${c.currency})` : undefined;
          },
          description: ({ slug }) => {
            const c = getCountry(slug);
            return c
              ? `Pay people and businesses in ${c.name} in ${c.currency}, over ${c.rail}. See your quote before you confirm.`
              : undefined;
          },
          sitemap: { priority: 0.8, changefreq: "weekly" },
          prerender: () => countries.map((c) => `/countries/${c.slug}`),
        },
      },
      {
        path: "solutions",
        element: <Solutions />,
        handle: {
          title: "Solutions",
          description:
            "Global collections, payouts, multi-currency accounts, FX rate locking and bulk payouts for Indian businesses.",
          sitemap: { priority: 0.9, changefreq: "monthly" },
        },
      },
      {
        path: "solutions/:slug",
        element: <SolutionDetail />,
        handle: {
          title: ({ slug }) => getSolution(slug)?.name,
          description: ({ slug }) => getSolution(slug)?.summary,
          sitemap: { priority: 0.8, changefreq: "monthly" },
          prerender: () => solutions.map((s) => `/solutions/${s.slug}`),
        },
      },
      {
        path: "policies/:slug",
        element: <PolicyPage />,
        handle: {
          title: ({ slug }) => getPolicy(slug)?.title,
          description: ({ slug }) => getPolicy(slug)?.summary,
          sitemap: { priority: 0.3, changefreq: "yearly" },
          prerender: () => policies.map((p) => `/policies/${p.slug}`),
        },
      },
      {
        // Rendered to dist/404.html (used by cPanel and Vercel for unknown URLs)
        path: "*",
        element: <NotFound />,
        handle: { title: "Page not found", noindex: true },
      },
    ],
  },
];

export default routes;
