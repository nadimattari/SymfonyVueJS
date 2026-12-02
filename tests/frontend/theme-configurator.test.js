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

    it("rings the selected primary and surface swatches without colliding with focus", () => {
        const source = readFileSync(configuratorPath, "utf8");
        const buttons = source.match(/<button\b[\s\S]*?<\/button>/g) ?? [];
        const selectedRing = source.match(/const selectedSwatchRing =\s*"([^"]+)"/)?.[1] ?? "";

        for (const token of [
            "ring-2",
            "ring-offset-2",
            "ring-surface-900",
            "dark:ring-surface-0",
            "ring-offset-surface-0",
            "dark:ring-offset-surface-900",
        ]) {
            assert.ok(
                selectedRing.includes(token),
                `selected swatch ring is missing ${token}`,
            );
        }

        const swatches = [
            {
                label: "primary",
                button: buttons.find((tag) =>
                    tag.includes(':aria-label="`Primary color: ${color.name}`"'),
                ),
                pressed: "theme.primary === color.name",
            },
            {
                label: "surface",
                button: buttons.find((tag) =>
                    tag.includes(':aria-label="`Surface: ${surface.name}`"'),
                ),
                pressed: "theme.surface === surface.name",
            },
        ];

        for (const { label, button, pressed } of swatches) {
            assert.ok(button, `${label} swatch button is missing`);
            assert.match(button, /focus-visible:outline-offset-4/);

            const classBinding = button.match(/:class="([^"]*)"/)?.[1] ?? "";
            assert.match(
                classBinding,
                new RegExp(pressed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
            );
            assert.match(classBinding, /selectedSwatchRing/);
        }
    });

    it("wires one persisted update path into the layout", () => {
        assert.match(layoutSource, /readThemeState\(/);
        assert.match(layoutSource, /applyPrimeVueTheme\(/);
        assert.match(layoutSource, /writeThemeState\(/);
        assert.match(layoutSource, /const\s+darkMode\s*=\s*computed\(\(\)\s*=>\s*theme\.value\.darkMode\)/);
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

    it("loads every built-in PrimeUIX preset into the theme runtime", async () => {
        const { THEME_PRESETS } = await import("../../assets/layout/theme-apply.js");
        const { PRESET_NAMES } = await import("../../assets/layout/theme-state.js");

        assert.deepEqual(Object.keys(THEME_PRESETS), PRESET_NAMES);

        for (const preset of Object.values(THEME_PRESETS)) {
            assert.ok(preset?.semantic, "preset is missing semantic tokens");
            assert.ok(preset?.components, "preset is missing component tokens");
        }
    });

    it("paints the footer accent with the active primary palette", () => {
        const footerSource = readFileSync(join(layoutDir, "AppFooter.vue"), "utf8");
        const cssSource = readFileSync(join(projectRoot, "assets/styles/app.css"), "utf8");

        assert.match(footerSource, /<span class="[^"]*layout-footer-accent[^"]*">/);
        assert.match(cssSource, /\.layout-footer-accent\s*\{[^}]*color:\s*var\(--p-primary-700\)/);
        assert.match(cssSource, /\.p-dark\s+\.layout-footer-accent\s*\{[^}]*color:\s*var\(--p-primary-300\)/);
    });
});
