import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router') || id.includes('/react/') || id.includes('\\react\\') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion') || id.includes('lenis')) {
              return 'vendor-motion';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('d3-geo')) {
              return 'vendor-geo';
            }
          }
          if (id.includes('src/components/home/nxvStoryData') || id.includes('src\\components\\home\\nxvStoryData')) {
            return 'story-data';
          }
          if (id.includes('src/components/industries') || id.includes('src\\components\\industries')) {
            return 'industries-ui';
          }
          if (id.includes('src/components/solutions') || id.includes('src\\components\\solutions')) {
            return 'solutions-ui';
          }
        },
      },
    },
  },
});
