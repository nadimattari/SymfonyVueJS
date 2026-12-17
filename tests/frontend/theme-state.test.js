import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
    DEFAULT_THEME_STATE,
    PRESET_NAMES,
    PRIMARY_COLORS,
    SURFACE_PALETTES,
    THEME_STORAGE_KEY,
    browserStorage,
    nextThemeState,
    normalizeThemeState,
    primaryPresetExtension,
    readThemeState,
    surfacePalette,
    writeThemeState,
} from "../../assets/layout/theme-state.js";

function fakeStorage(initial = {}) {
    const values = new Map(Object.entries(initial));
    return {
        getItem(key) {
            return values.has(key) ? values.get(key) : null;
        },
        setItem(key, value) {
            values.set(key, String(value));
        },
        values,
    };
}

describe("persisted theme state", () => {
    it("uses one versioned storage key and an Aura-baseline default", () => {
        assert.equal(THEME_STORAGE_KEY, "symfonyvuejs:theme:v1");
        assert.deepEqual(DEFAULT_THEME_STATE, {
            primary: "emerald",
            surface: "slate",
            preset: "Aura",
            darkMode: false,
        });
    });

    it("offers the upstream palettes and presets but no menu mode", () => {
        assert.deepEqual(PRESET_NAMES, ["Aura", "Lara", "Material", "Nora"]);
        assert.equal(PRIMARY_COLORS.length, 17);
        assert.deepEqual(PRIMARY_COLORS.slice(0, 3).map((color) => color.name), [
            "noir",
            "emerald",
            "green",
        ]);
        assert.equal(PRIMARY_COLORS.at(-1).name, "rose");
        assert.deepEqual(SURFACE_PALETTES.map((surface) => surface.name), [
            "slate",
            "gray",
            "zinc",
            "neutral",
            "stone",
            "soho",
            "viva",
            "ocean",
        ]);
        assert.ok(!PRIMARY_COLORS.some((color) => color.name === "menu mode"));
    });

    it("accepts Material as a persisted preset", () => {
        assert.deepEqual(
            normalizeThemeState({
                primary : "blue",
                surface : "ocean",
                preset  : "Material",
                darkMode: true,
            }),
            { primary: "blue", surface: "ocean", preset: "Material", darkMode: true },
        );
    });

    it("normalizes unknown values field by field", () => {
        assert.deepEqual(
            normalizeThemeState({
                primary: "pink",
                surface: "ocean",
                preset: "Nora",
                darkMode: true,
            }),
            { primary: "pink", surface: "ocean", preset: "Nora", darkMode: true },
        );
        assert.deepEqual(
            normalizeThemeState({
                primary: "not-a-color",
                surface: "not-a-surface",
                preset: "NotAPreset",
                darkMode: "yes",
            }),
            DEFAULT_THEME_STATE,
        );
    });

    it("tolerates malformed state shapes", () => {
        for (const candidate of [null, undefined, [], "Aura", 42, true]) {
            assert.deepEqual(normalizeThemeState(candidate), DEFAULT_THEME_STATE);
        }
    });

    it("returns defaults when storage is missing, empty, or malformed", () => {
        assert.deepEqual(readThemeState(null), DEFAULT_THEME_STATE);
        assert.deepEqual(readThemeState(fakeStorage()), DEFAULT_THEME_STATE);
        assert.deepEqual(
            readThemeState(fakeStorage({ [THEME_STORAGE_KEY]: "{not json" })),
            DEFAULT_THEME_STATE,
        );
    });

    it("restores valid stored choices and ignores unknown fields", () => {
        const storage = fakeStorage({
            [THEME_STORAGE_KEY]: JSON.stringify({
                primary: "violet",
                surface: "zinc",
                preset: "Lara",
                darkMode: true,
                menuMode: "overlay",
            }),
        });

        assert.deepEqual(readThemeState(storage), {
            primary: "violet",
            surface: "zinc",
            preset: "Lara",
            darkMode: true,
        });
    });

    it("does not throw when storage access fails", () => {
        const blocked = {
            getItem() {
                throw new Error("storage blocked");
            },
            setItem() {
                throw new Error("quota exceeded");
            },
        };

        assert.deepEqual(readThemeState(blocked), DEFAULT_THEME_STATE);
        assert.equal(writeThemeState(blocked, DEFAULT_THEME_STATE), false);
    });

    it("writes normalized JSON and reports success", () => {
        const storage = fakeStorage();
        const state = nextThemeState(DEFAULT_THEME_STATE, { preset: "Nora", darkMode: true });

        assert.equal(writeThemeState(storage, state), true);
        assert.deepEqual(JSON.parse(storage.values.get(THEME_STORAGE_KEY)), state);
    });

    it("patches state without mutating the previous object", () => {
        const next = nextThemeState(DEFAULT_THEME_STATE, { primary: "rose" });

        assert.equal(next.primary, "rose");
        assert.equal(DEFAULT_THEME_STATE.primary, "emerald");
        assert.notEqual(next, DEFAULT_THEME_STATE);
    });

    it("builds the upstream noir and palette preset extensions", () => {
        assert.equal(surfacePalette("slate")[500], "#64748b");
        assert.equal(surfacePalette("ocean")[900], "#183240");
        assert.equal(surfacePalette("unknown"), null);

        const noir = primaryPresetExtension("noir");
        assert.equal(noir.semantic.primary[500], "{surface.500}");
        assert.equal(noir.semantic.colorScheme.light.primary.color, "{primary.950}");
        assert.equal(noir.semantic.colorScheme.dark.primary.color, "{primary.50}");

        const emerald = primaryPresetExtension("emerald");
        assert.equal(emerald.semantic.primary[500], "#10b981");
        assert.equal(emerald.semantic.colorScheme.light.primary.color, "{primary.500}");
        assert.equal(emerald.semantic.colorScheme.dark.primary.color, "{primary.400}");
        assert.equal(primaryPresetExtension("unknown"), null);
    });

    it("exposes a storage getter that never throws", () => {
        const storage = browserStorage();
        assert.ok(storage === null || typeof storage.getItem === "function");
    });
});
