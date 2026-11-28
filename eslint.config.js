import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import pluginVue from "eslint-plugin-vue";

export default defineConfig([
    {
        ignores: [
            "node_modules/**",
            "vendor/**",
            "var/**",
            "public/bundles/**",
            "public/build/**",
        ],
    },
    {
        files: ["**/*.js"],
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
