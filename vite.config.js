import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { PAGES, SITE_URL } from "./src/seo/pages.js";

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// After the build, write dist/<route>/index.html for every page with that
// page's own title, description, canonical and Open Graph tags. Crawlers
// then get correct metadata in the raw HTML, without running JavaScript.
// The React app itself is unchanged and boots the same on every route.
const perRouteHtml = () => ({
  name: "per-route-html",
  apply: "build",
  closeBundle() {
    const dist = path.resolve("dist");
    const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");

    for (const [route, { title, description }] of Object.entries(PAGES)) {
      const url = `${SITE_URL}${route === "/" ? "/" : route}`;
      const t = escapeHtml(title);
      const d = escapeHtml(description);

      const html = base
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${d}" />`,
        )
        .replace(
          /<link rel="canonical" href="[^"]*" \/>/,
          `<link rel="canonical" href="${url}" />`,
        )
        .replace(
          /<meta property="og:url" content="[^"]*" \/>/,
          `<meta property="og:url" content="${url}" />`,
        )
        .replace(
          /<meta property="og:title" content="[^"]*" \/>/,
          `<meta property="og:title" content="${t}" />`,
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${d}" />`,
        );

      const outDir = route === "/" ? dist : path.join(dist, route);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "index.html"), html);
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), perRouteHtml()],
});
