import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relativePath) => readFileSync(join(projectRoot, relativePath), "utf8");

describe("Sakai dashboard accessibility", () => {
    it("labels every icon-only dashboard button", () => {
        for (const file of [
            "assets/components/dashboard/RecentSalesWidget.vue",
            "assets/components/dashboard/BestSellingWidget.vue",
            "assets/components/dashboard/NotificationsWidget.vue",
        ]) {
            assert.match(read(file), /<Button\b[^>]*aria-label=/, `${file} has an unlabeled button`);
        }
    });

    it("uses high-contrast link tokens for accent text", () => {
        for (const file of [
            "assets/components/dashboard/StatsWidget.vue",
            "assets/components/dashboard/BestSellingWidget.vue",
            "assets/components/dashboard/NotificationsWidget.vue",
        ]) {
            const source = read(file);
            assert.doesNotMatch(
                source,
                /(?:<span|<td)[^>]*class="[^"]*\b(?:text-primary|text-(?:orange|cyan|pink|purple|teal)-500)\b/,
                `${file} uses a low-contrast accent class`,
            );
            assert.match(source, /text-link/, `${file} has no high-contrast accent class`);
        }
    });

    it("keeps the main landmark background dark in dark mode", () => {
        const source = read("assets/layout/AppLayout.vue");

        assert.match(source, /<main[^>]*\bbg-gray-50\b[^>]*\bdark:bg-/);
    });

    it("uses the primary text token for chart labels", () => {
        const source = read("assets/components/dashboard/RevenueStreamWidget.vue");

        assert.doesNotMatch(source, /fill-current|--p-text-color|fill-slate-/);
        assert.match(source, /class="dashboard-chart-label text-xs"/);
        assert.match(
            read("assets/styles/app.css"),
            /\.dashboard-chart-label\s*\{\s*fill: #334155;/,
        );
    });
});
