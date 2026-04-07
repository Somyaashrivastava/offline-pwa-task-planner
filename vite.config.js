import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Offline Task Planner",
        short_name: "Tasks",
        theme_color: "#6366f1",
        background_color: "#f1f5f9",
        display: "standalone",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\./,
            handler: "NetworkFirst",
            options: { cacheName: "api-cache" },
          },
        ],
      },
    }),
  ],
  server: { port: 5174 },
});
