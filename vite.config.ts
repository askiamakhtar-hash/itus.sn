import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Adresse publique : SITE_URL si définie, sinon le domaine de production connu de Vercel. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE_URL = (process.env.SITE_URL || (vercel ? `https://${vercel}` : "https://www.itus.sn")).replace(/\/+$/, "");

function seo(): Plugin {
  return {
    name: "itus-seo",
    transformIndexHtml: html => html.replaceAll("%SITE_URL%", SITE_URL),
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
      this.emitFile({
        type: "asset", fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url></urlset>\n`,
      });
    },
  };
}

export default defineConfig({ plugins: [react(), seo()], build: { assetsInlineLimit: 0 } });
