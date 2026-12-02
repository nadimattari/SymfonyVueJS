import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relativePath) => readFileSync(join(projectRoot, relativePath), "utf8");

describe("dashboard accessibility", () => {
    it("exposes a focusable page heading", () => {
        const source = read("assets/views/Dashboard.vue");

        assert.match(source, /<h1[^>]*id="dashboard-heading"[^>]*tabindex="-1"/);
        assert.match(source, /aria-labelledby="dashboard-heading"/);
    });

    it("keeps the main landmark background dark in dark mode", () => {
        const source = read("assets/layout/AppLayout.vue");

        assert.match(source, /<main[^>]*\bbg-gray-50\b[^>]*\bdark:bg-/);
    });
});
