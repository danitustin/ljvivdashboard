import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path matches the GitHub Pages subpath: https://danitustin.github.io/ljvivdashboard/
export default defineConfig({
  base: "/ljvivdashboard/",
  plugins: [react()],
});
