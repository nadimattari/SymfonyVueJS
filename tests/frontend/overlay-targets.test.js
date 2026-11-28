import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const vueFiles = readdirSync(join(projectRoot, "assets"), { recursive: true })
    .filter((name) => name.endsWith(".vue"))
    .map((name) => join(projectRoot, "assets", name));

// PrimeVue components in this demo whose popup panel defaults to `body`.
// Keep this list in sync with the components used in assets/views/**.
const overlayComponents = [
    "AutoComplete",
    "DatePicker",
    "InputTags",
    "Menu",
    "Password",
    "Select",
    "SplitButton",
    "TreeSelect",
];
const validTargets = new Set(["self", "#overlay-target"]);
const appendToPattern = /(?::|v-bind:)?append-to\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>]+))/g;

function relativePath(file) {
    return file.replace(`${projectRoot}/`, "");
}

function lineNumber(source, index) {
    return source.slice(0, index).split("\n").length;
}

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

            for (const match of source.matchAll(appendToPattern)) {
                const value = match[1] ?? match[2] ?? match[3];
                if (!validTargets.has(value)) {
                    offenders.push(`${relativePath(file)}:${lineNumber(source, match.index)}: ${value}`);
                }
            }

            const teleport = source.match(/<Teleport[^>]*\bto\s*=\s*(?:"([^"]*)"|'([^']*)')/g) ?? [];
            for (const directive of teleport) {
                if (/"(?:body|#main-content)"|'(?:body|#main-content)'/.test(directive)) {
                    offenders.push(`${relativePath(file)}: Teleport ${directive}`);
                }
            }
        }

        assert.deepEqual(offenders, []);
    });

    it("requires an explicit stable target on every overlay-capable component", () => {
        const offenders = [];
        const tagPattern = new RegExp(`<(${overlayComponents.join("|")})\\b([\\s\\S]*?)(?:/>|>)`, "g");

        for (const file of vueFiles) {
            const source = readFileSync(file, "utf8");

            for (const match of source.matchAll(tagPattern)) {
                const values = [...match[2].matchAll(appendToPattern)].map(
                    (attribute) => attribute[1] ?? attribute[2] ?? attribute[3],
                );

                if (values.length !== 1 || !validTargets.has(values[0])) {
                    offenders.push(
                        `${relativePath(file)}:${lineNumber(source, match.index)} <${match[1]}> append-to=${values.join(",") || "missing"}`,
                    );
                }
            }
        }

        assert.deepEqual(offenders, []);
    });
});
