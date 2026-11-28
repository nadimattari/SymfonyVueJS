import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
    DESKTOP_MEDIA_QUERY,
    isMenuExpanded,
    nextMenuState,
    resetMenuState,
} from "../../assets/layout/layout-state.js";

describe("Sakai layout menu state", () => {
    it("uses Tailwind's lg breakpoint as the single desktop boundary", () => {
        assert.equal(DESKTOP_MEDIA_QUERY, "(min-width: 64rem)");
    });

    it("reports desktop collapse state as aria-expanded", () => {
        assert.equal(
            isMenuExpanded({
                desktop: true,
                menuCollapsed: false,
                mobileMenuOpen: false,
            }),
            true,
        );
        assert.equal(
            isMenuExpanded({
                desktop: true,
                menuCollapsed: true,
                mobileMenuOpen: false,
            }),
            false,
        );
    });

    it("reports mobile sidebar state as aria-expanded", () => {
        assert.equal(
            isMenuExpanded({
                desktop: false,
                menuCollapsed: true,
                mobileMenuOpen: false,
            }),
            false,
        );
        assert.equal(
            isMenuExpanded({
                desktop: false,
                menuCollapsed: true,
                mobileMenuOpen: true,
            }),
            true,
        );
    });

    it("toggles desktop collapse and never opens the mobile overlay", () => {
        assert.deepEqual(
            nextMenuState({
                desktop: true,
                menuCollapsed: false,
                mobileMenuOpen: true,
            }),
            { menuCollapsed: true, mobileMenuOpen: false },
        );
    });

    it("toggles the mobile overlay and never collapses the desktop menu", () => {
        assert.deepEqual(
            nextMenuState({
                desktop: false,
                menuCollapsed: true,
                mobileMenuOpen: false,
            }),
            { menuCollapsed: false, mobileMenuOpen: true },
        );
    });

    it("clears exclusive state when the breakpoint changes", () => {
        assert.deepEqual(resetMenuState(), {
            menuCollapsed: false,
            mobileMenuOpen: false,
        });
    });
});
