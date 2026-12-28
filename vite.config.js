import process from "node:process";
import Symfony from "@symfony/reprise/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const isWatchMode = process.argv.includes("--watch");

export default defineConfig({
    input: {
        app: "./assets/app.js",
    },
    build: {
        ...(isWatchMode
            ? {
                watch: {
                    exclude: ["public/build/**", "var/**", "vendor/**", "node_modules/**", ".git/**"],
                },
            }
            : {}),
    },
    plugins: [Symfony(), vue()],
});
