import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        // Libraries change rarely, so ship them as separate long-cached files.
        advancedChunks: {
          groups: [
            {
              name: "react",
              test:
                /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
            },
            {
              name: "motion",
              test:
                /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/,
            },
            { name: "geo", test: /node_modules[\\/](d3-[a-z]+)[\\/]/ },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
