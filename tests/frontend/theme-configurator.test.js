import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const layoutDir = join(projectRoot, "assets/layout");
const topbarSource = readFileSync(join(layoutDir, "AppTopbar.vue"), "utf8");
const layoutSource = readFileSync(join(layoutDir, "AppLayout.vue"), "utf8");
const configuratorPath = join(layoutDir, "AppConfigurator.vue");

describe("topbar theme configurator", () => {
    it("renders an accessible disclosure trigger", () => {
        assert.match(topbarSource, /aria-label="Theme configurator"/);
        assert.match(topbarSource, /aria-controls="theme-configurator"/);
        assert.match(topbarSource, /:aria-expanded="configuratorOpen"/);
        assert.match(topbarSource, /<AppConfigurator\b/);
    });

    it("closes the panel on Escape with focus return and on an outside pointer press", () => {
        assert.match(topbarSource, /import AppConfigurator from "\.\/AppConfigurator\.vue";/);
        assert.match(topbarSource, /@keydown\.esc/);
        assert.match(topbarSource, /addEventListener\("pointerdown"/);
        assert.match(topbarSource, /configuratorTrigger\.value\?\.focus\(\)/);
    });

    it("provides labelled Primary, Surface, and Presets groups with no menu mode", () => {
        assert.equal(existsSync(configuratorPath), true, "AppConfigurator.vue is missing");
        const source = readFileSync(configuratorPath, "utf8");

        assert.match(source, /id="theme-configurator"/);
        assert.match(source, /aria-label="Theme configurator"/);
        assert.match(source, /<legend[^>]*>Primary<\/legend>/);
        assert.match(source, /<legend[^>]*>Surface<\/legend>/);
        assert.match(source, /<legend[^>]*>Presets<\/legend>/);
        assert.match(source, /:aria-pressed="/);
        assert.match(source, /focus-visible:outline/);
        assert.doesNotMatch(source, /Menu Mode/);
    });

    it("wires one persisted update path into the layout", () => {
        assert.match(layoutSource, /readThemeState\(/);
        assert.match(layoutSource, /applyPrimeVueTheme\(/);
        assert.match(layoutSource, /writeThemeState\(/);
        assert.match(layoutSource, /const darkMode = computed\(\(\) => theme\.value\.darkMode\)/);
        assert.match(layoutSource, /configuratorOpen\.value = false/);

        for (const event of [
            "toggle-configurator",
            "select-primary",
            "select-surface",
            "select-preset",
        ]) {
            assert.match(layoutSource, new RegExp(`@${event}=`));
        }
    });

    it("keeps the preset's dark surface scale while applying the chosen light surface", () => {
        const applySource = readFileSync(join(layoutDir, "theme-apply.js"), "utf8");

        assert.match(applySource, /colorScheme\.light\.surface = surface/);
        assert.match(applySource, /colorScheme\.dark\.surface = surfacePalette\("zinc"\)/);
        assert.doesNotMatch(applySource, /\.surfacePalette\(surface\)/);
    });
});
