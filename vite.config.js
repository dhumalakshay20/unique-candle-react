import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { catalog } from "./src/data/catalog.js";
import { posts } from "./src/data/content.js";
import { paths, staticRoutes } from "./src/data/paths.js";

// Every page gets its own index.html in dist/, so direct links and refresh work on any static host
// without server rewrite rules (no .htaccess needed). 404.html covers unknown URLs where the host supports it.
const staticPages = () => ({
  name: "static-pages",
  apply: "build",
  async closeBundle() {
    const routes = [
      ...staticRoutes,
      ...Object.keys(catalog).map(paths.product),
      ...posts.map((post) => paths.post(post.slug)),
    ];
    for (const route of routes) {
      await mkdir(join("dist", route), { recursive: true });
      await copyFile("dist/index.html", join("dist", route, "index.html"));
    }
    await copyFile("dist/index.html", "dist/404.html");
  },
});

export default defineConfig({
  base: "/", // site in a sub-folder? set it here, e.g. "/unique-candle/"
  plugins: [react(), staticPages()],
});
