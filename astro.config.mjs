// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://biosuport.pe",
  integrations: [icon()],
  vite: {
    // @ts-ignore
    plugins: [tailwindcss()],
  },
});
