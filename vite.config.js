import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
const isRender = Boolean(process.env.RENDER);

export default defineConfig({
  base: isRender ? "/" : process.env.NODE_ENV === "production" ? "/Spylt-awward-clone/" : "/",
  build: {
    outDir: isRender ? "build" : "docs"
  },
  plugins: [react(), tailwindcss()],
});
