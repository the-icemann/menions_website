import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
          tanstack: ["@tanstack/react-router", "@tanstack/react-query"],
          gsap: ["gsap", "@gsap/react"],
          radix: ["@radix-ui/react-accordion", "@radix-ui/react-dialog", "@radix-ui/react-tabs", "@radix-ui/react-slider"],
        },
      },
    },
  },
})
