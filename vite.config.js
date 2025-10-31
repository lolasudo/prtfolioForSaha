import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteImagemin from "vite-plugin-imagemin";

export default defineConfig({
  base: "./", // ✅ относительные пути — нужно для Vercel
  plugins: [
    react(),
    viteImagemin({
      mozjpeg: { quality: 80 },
      optipng: { optimizationLevel: 5 },
      webp: { quality: 80 },
      gifsicle: { optimizationLevel: 3 },
      svgo: false,
    }),
  ],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    emptyOutDir: true,
    cssMinify: true,
    target: "esnext",
    assetsInlineLimit: 4096, // ✅ инлайн мелких картинок <4KB
    chunkSizeWarningLimit: 1000,
  },
  server: {
    host: true,
    port: 5173,
    open: true,
  },
  preview: {
    port: 4173,
  },
});
