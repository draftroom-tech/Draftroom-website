import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { copyFileSync } from "fs";

/**
 * Vercel serves /404.html, with a real 404 status, for unknown URLs. Shipping
 * a copy of the app there lets React Router show the NotFound page.
 */
const notFoundPage = (): Plugin => {
  let outDir = "";
  return {
    name: "not-found-page",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      copyFileSync(path.join(outDir, "index.html"), path.join(outDir, "404.html"));
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    // This computer only. "::" would expose the dev server to the whole network.
    host: "localhost",
    port: 8080,
  },
  plugins: [react(), notFoundPage()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
