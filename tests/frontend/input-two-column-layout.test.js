import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const source = readFileSync(join(projectRoot, "assets/views/uikit/Input.vue"), "utf8");
const column = '<div class="space-y-4 md:w-1/2">';

describe("Input page two-column layout", () => {
    it("uses the upstream responsive two-column wrapper", () => {
        assert.match(source, /<div class="flex flex-col gap-8 md:flex-row">/);
        assert.equal(source.split(column).length - 1, 2);
    });

    it("groups text and value controls in the first column", () => {
        const first = source.indexOf(column);
        const second = source.indexOf(column, first + column.length);
        const text = source.indexOf('aria-labelledby="input-text-heading"');
        const values = source.indexOf('aria-labelledby="input-values-heading"');

        assert.ok(first < text && text < values && values < second);
    });

    it("groups selection and input-group controls in the second column", () => {
        const second = source.indexOf(column, source.indexOf(column) + column.length);
        const selection = source.indexOf('aria-labelledby="input-selection-heading"');
        const groups = source.indexOf('aria-labelledby="input-groups-heading"');

        assert.ok(second < selection && selection < groups);
    });

    it("keeps the narrow selection controls full width until the xl breakpoint", () => {
        const selection = source.slice(
            source.indexOf('aria-labelledby="input-selection-heading"'),
            source.indexOf('aria-labelledby="input-groups-heading"'),
        );

        assert.doesNotMatch(selection, /md:col-span-6/);
        assert.match(selection, /xl:col-span-6/);
    });
});
