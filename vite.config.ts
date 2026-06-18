import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// React + Vite の最小構成
// base: GitHub Pages はサブパス（/<リポジトリ名>/）配信のため指定する
export default defineConfig({
  base: "/yoketsu-karuta/",
  plugins: [react()],
});
