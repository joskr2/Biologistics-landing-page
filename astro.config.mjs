// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import alpinejs from "@astrojs/alpinejs";

// https://astro.build/config
export default defineConfig({
  site: "https://biologistics.pe",
  integrations: [icon(), sitemap(), alpinejs()],
  image: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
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
    server: {
      host: true,
      allowedHosts: true,
    },
    preview: {
      host: true,
      allowedHosts: true,
    },
  },
  compressHTML: true,
});
