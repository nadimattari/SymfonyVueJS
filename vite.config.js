import Symfony from "@symfony/reprise/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
    input: {
        app: "./assets/app.js",
    },
    plugins: [Symfony(), vue()],
});
