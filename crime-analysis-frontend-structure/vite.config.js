import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      "/auth": "http://localhost:8000",
      "/api": "http://localhost:8000",
      "/crime": "http://localhost:8000",
      "/crimes": "http://localhost:8000",
      "/victim": "http://localhost:8000",
      "/victims": "http://localhost:8000",
      "/offender": "http://localhost:8000",
      "/offenders": "http://localhost:8000",
      "/dashboard": "http://localhost:8000",
    },
  },
});
