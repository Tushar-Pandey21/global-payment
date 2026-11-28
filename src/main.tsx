import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import routes from "./router";

// createBrowserRouter automatically picks up window.__staticRouterHydrationData
// that the pre-renderer embeds in each page.
const router = createBrowserRouter(routes);

const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

const container = document.getElementById("root")!;

// Production pages are pre-rendered → hydrate. `npm run dev` serves an empty shell → render.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
