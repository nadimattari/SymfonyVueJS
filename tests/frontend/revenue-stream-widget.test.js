import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relativePath) => readFileSync(join(projectRoot, relativePath), "utf8");

describe("Revenue Stream widget", () => {
    it("uses a dependency-free chart with a text alternative", () => {
        const source = read("assets/components/dashboard/RevenueStreamWidget.vue");

        assert.doesNotMatch(source, /layout\/composables\/layout/);
        assert.doesNotMatch(source, /useLayout/);
        assert.doesNotMatch(source, /<Chart\b/);
        assert.match(source, /<svg[\s\S]*?role="img"/);
        assert.match(source, /aria-labelledby="revenue-chart-title revenue-chart-desc"/);

        for (const token of ["--p-primary-400", "--p-primary-300", "--p-primary-200"]) {
            assert.match(source, new RegExp(token.replace(/-/g, "\\-")));
        }

        for (const value of ["4000", "10000", "15000", "8400", "7500"]) {
            assert.match(source, new RegExp(`\\b${value}\\b`));
        }
    });

    it("is imported and rendered by the dashboard", () => {
        const source = read("assets/views/Dashboard.vue");

        assert.match(
            source,
            /^\s*import RevenueStreamWidget from ["']\.\.\/components\/dashboard\/RevenueStreamWidget\.vue["'];/m,
        );
        assert.match(source, /<RevenueStreamWidget\s*\/>/);
    });
});
