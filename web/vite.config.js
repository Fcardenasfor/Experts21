import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The browser bundle only imports src/. Server-only files (netlify/lib/*) are never imported here,
// so agent prompts, knowledge documents and the API key cannot end up in dist/.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist", sourcemap: false },
});
