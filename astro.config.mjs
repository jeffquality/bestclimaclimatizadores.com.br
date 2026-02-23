// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from '@astrojs/sitemap';
import icon from "astro-icon";

export default defineConfig({
  site: 'https://www.qualitysmi.com.br', // colocar a url do cliente
  integrations: [icon(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
