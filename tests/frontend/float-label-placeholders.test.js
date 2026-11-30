import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const source = readFileSync(join(projectRoot, "assets/views/uikit/FloatLabel.vue"), "utf8");

describe("Float Label demo", () => {
    it("does not combine floating labels with placeholders", () => {
        const blocks = source.match(/<FloatLabel\b[\s\S]*?<\/FloatLabel>/g) ?? [];

        assert.equal(blocks.length, 10, "expected ten FloatLabel examples");
        for (const [index, block] of blocks.entries()) {
            assert.match(block, /<label\b/, `FloatLabel ${index + 1} has no label`);
            assert.doesNotMatch(block, /\bplaceholder\s*=/, `FloatLabel ${index + 1} has a placeholder`);
        }
    });
});
