import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const sidebarSource = readFileSync(
    join(projectRoot, "assets/layout/AppSidebar.vue"),
    "utf8",
);
const asideTag = sidebarSource.match(/<aside\b[^>]*>/)?.[0] ?? "";
const classValue = asideTag.match(/\bclass="([^"]*)"/)?.[1] ?? "";
const classes = new Set(classValue.split(/\s+/).filter(Boolean));

describe("Sakai sidebar scrolling", () => {
    it("constrains the fixed sidebar to the viewport so its menu can scroll", () => {
        assert.equal(classes.has("fixed"), true);
        assert.equal(classes.has("top-14"), true);
        assert.equal(
            classes.has("bottom-0"),
            true,
            "a fixed sidebar without bottom-0 grows to its content height and never scrolls internally",
        );
        assert.equal(classes.has("overflow-y-auto"), true);
    });
});
