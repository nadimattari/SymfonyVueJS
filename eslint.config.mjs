import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import pluginVue from "eslint-plugin-vue";

// Flat config names and precedence: https://eslint.org/docs/latest/use/configure/configuration-files
export default defineConfig([
    globalIgnores([
        "node_modules/**",
        "vendor/**",
        "var/**",
        "public/bundles/**",
        "public/build/**",
    ]),
    {
        name: "symfonyvuejs/javascript",
        files: ["assets/**/*.js", "tests/frontend/**/*.js", "vite.config.js", "eslint.config.mjs"],
        plugins: {
            js,
        },
        extends: ["js/recommended"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
        },
        rules: {
            "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
        },
    },
    {
        name: "symfonyvuejs/vue",
        files: ["assets/**/*.vue"],
        // Source: https://eslint.vuejs.org/user-guide/#applying-the-configs-to-a-subset-of-files
        extends: [pluginVue.configs["flat/recommended"]],
        rules: {
            // Match the project's four-space JavaScript style and upstream Sakai templates.
            "vue/html-indent": ["error", 4],
            "vue/html-self-closing": "off",
            "vue/max-attributes-per-line": "off",
            "vue/singleline-html-element-content-newline": "off",
        },
    },
]);
