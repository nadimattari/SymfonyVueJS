import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const source = readFileSync(join(projectRoot, "assets/layout/AppMenu.vue"), "utf8");

function groupSection(label, nextLabel) {
    const start = source.indexOf(`label: "${label}"`);
    const end = source.indexOf(`label: "${nextLabel}"`);

    assert.notEqual(start, -1, `missing ${label} group`);
    assert.notEqual(end, -1, `missing ${nextLabel} group`);
    assert.ok(start < end, `${label} must come before ${nextLabel}`);

    return source.slice(start, end);
}

describe("Sakai menu grouping", () => {
    const uiComponents = groupSection("UI Components", "Pages");
    const pages = groupSection("Pages", "Get Started");

    it("keeps Timeline with the UI component demos", () => {
        assert.match(uiComponents, /label: "Timeline".*to: "\/pages\/timeline"/s);
        assert.doesNotMatch(pages, /label: "Timeline"/);
    });

    it("orders Timeline after Charts and before Misc", () => {
        assert.ok(uiComponents.indexOf('label: "Charts"') < uiComponents.indexOf('label: "Timeline"'));
        assert.ok(uiComponents.indexOf('label: "Timeline"') < uiComponents.indexOf('label: "Misc"'));
    });

    it("lists Icons before Blocks", () => {
        assert.ok(uiComponents.indexOf('label: "Icons"') < uiComponents.indexOf('label: "Blocks"'));
    });
});
