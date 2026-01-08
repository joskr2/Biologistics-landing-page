// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://biosuport.pe",
  integrations: [icon()],
  vite: {
    build: {
      cssMinify: true,
      minify: "esbuild",
      rollupOptions: {
        output: {
          manualChunks: {
            "astro-icon": ["astro-icon/components"],
          },
        },
      },
    },
  },
  compressHTML: true,
});
