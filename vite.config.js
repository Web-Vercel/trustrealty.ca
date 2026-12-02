import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { listingMetadata } from "./src/data/listings/metadata.js";
import { publicListings } from "./src/data/listings/published.js";

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function listingHead(html, metadata) {
  const { title, description, url, image } = Object.fromEntries(
    Object.entries(metadata).map(([key, value]) => [key, escapeHtml(value)]),
  );
  return html
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${url}" />`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, () => `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:image"[^>]*>/, () => [
      `<meta property="og:url" content="${url}" />`,
      image && `<meta property="og:image" content="${image}" />`,
    ].filter(Boolean).join("\n    "));
}

function listingPages() {
  return {
    name: "listing-pages",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const html = bundle["index.html"].source;
        for (const listing of [null, ...publicListings]) {
          const path = listing ? `listings/${listing.slug}` : "listings";
          this.emitFile({ type: "asset", fileName: `${path}.html`, source: listingHead(html, listingMetadata(listing)) });
        }

        if (publicListings.length) {
          const sitemap = readFileSync(new URL("./public/sitemap.xml", import.meta.url), "utf8");
          const entries = publicListings.map((listing) => `<url><loc>${escapeHtml(listingMetadata(listing).url)}</loc></url>`);
          this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap.replace("</urlset>", `${entries.join("\n")}\n</urlset>`) });
        }
      },
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  const previewDrafts = command === "serve" && env.VITE_PREVIEW_LISTING_DRAFTS === "true";

  return {
    plugins: [react(), listingPages(), {
      name: "listing-catalogue",
      resolveId(id) {
        if (id === "virtual:listing-catalogue") return "\0listing-catalogue";
      },
      load(id) {
        if (id !== "\0listing-catalogue") return;
        const draftExport = previewDrafts
          ? 'export { draftListings } from "/src/data/listings/drafts/index.js";'
          : "export const draftListings = [];";
        return `${draftExport} export const publicListings = ${JSON.stringify(publicListings)};`;
      },
    }],
  };
});
