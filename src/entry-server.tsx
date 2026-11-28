import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
import routes from "./router";
import { resolveMeta, type RouteHandle } from "./route-meta";
import { siteConfig } from "./site.config";

export { routes, siteConfig };

const handler = createStaticHandler(routes);

/** Render one URL to HTML. Used by scripts/prerender.mjs at build time. */
export async function render(url: string) {
  const request = new Request(new URL(url, "http://localhost"));
  const context = await handler.query(request);

  if (context instanceof Response) {
    // A loader returned a redirect — nothing to pre-render.
    return {
      redirect: context.headers.get("Location"),
      status: context.status,
    };
  }

  const router = createStaticRouter(handler.dataRoutes, context);
  const rendered = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} />
    </StrictMode>,
  );

  // React Router appends its hydration-data <script> to the markup. Move it out of
  // #root so the markup inside #root matches exactly what the client renders.
  const scriptRe =
    /<script[^>]*>window\.__staticRouterHydrationData[\s\S]*?<\/script>$/;
  const hydrationScript = rendered.match(scriptRe)?.[0] ?? "";
  const html = rendered.replace(scriptRe, "");

  const meta = resolveMeta(
    context.matches.map((m) => ({
      handle: m.route.handle as RouteHandle | undefined,
      params: m.params,
    })),
  );

  return { html, hydrationScript, meta, status: context.statusCode };
}
