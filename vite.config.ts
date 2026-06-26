import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Sound Healing Guide",
        short_name: "Sound Guide",
        description: "A silent visual guide for singing-bowl sessions.",
        theme_color: "#0d0b14",
        background_color: "#0d0b14",
        display: "standalone",
        orientation: "landscape",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
    }),
  ],
  test: { globals: true, environment: "jsdom" },
});
