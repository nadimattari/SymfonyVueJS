import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const vueFiles = readdirSync(join(projectRoot, "assets"), { recursive: true })
    .filter((name) => name.endsWith(".vue"))
    .map((name) => join(projectRoot, "assets", name));

describe("PrimeVue overlay targets", () => {
    it("keeps the shared overlay target inside the persistent main landmark", () => {
        const layout = readFileSync(join(projectRoot, "assets/layout/AppLayout.vue"), "utf8");

        assert.match(
            layout,
            /<main[^>]*id="main-content"[\s\S]*?<div[^>]*id="overlay-target"[\s\S]*?<\/div>[\s\S]*?<\/main>/,
        );
    });

    it("routes every non-inline overlay to the dedicated stable target", () => {
        const offenders = [];

        for (const file of vueFiles) {
            const source = readFileSync(file, "utf8");
            const pattern = /(?::|v-bind:)?append-to\s*=\s*(?:"([^"]+)"|'([^']+)')/g;

            for (const match of source.matchAll(pattern)) {
                const value = match[1] ?? match[2];
                if (value !== "self" && value !== "#overlay-target") {
                    offenders.push(`${file.replace(`${projectRoot}/`, "")}: ${value}`);
                }
            }
        }

        assert.deepEqual(offenders, []);
    });
});
