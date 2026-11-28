/**
 * Tailwind's `lg` breakpoint is 64rem. The layout uses this one boundary for
 * media queries and JavaScript state so the sidebar and aria-expanded cannot
 * disagree between 992px and 1023px.
 *
 * Sources:
 * - https://tailwindcss.com/docs/responsive-design
 * - https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia
 */
export const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

/**
 * @typedef {object} MenuState
 * @property {boolean} desktop Whether the viewport uses the static sidebar.
 * @property {boolean} menuCollapsed Whether the desktop sidebar is collapsed.
 * @property {boolean} mobileMenuOpen Whether the mobile overlay is open.
 */

/**
 * Computes the value exposed by the menu button's aria-expanded attribute.
 *
 * @param {MenuState} state
 * @returns {boolean}
 */
export function isMenuExpanded({ desktop, menuCollapsed, mobileMenuOpen }) {
    return desktop ? !menuCollapsed : mobileMenuOpen;
}

/**
 * Computes the next exclusive menu state. Desktop collapse and mobile overlay
 * are mutually exclusive because only one of them can be visible at a time.
 *
 * @param {MenuState} state
 * @returns {{ menuCollapsed: boolean, mobileMenuOpen: boolean }}
 */
export function nextMenuState({ desktop, menuCollapsed, mobileMenuOpen }) {
    return desktop
        ? { menuCollapsed: !menuCollapsed, mobileMenuOpen: false }
        : { menuCollapsed: false, mobileMenuOpen: !mobileMenuOpen };
}

/**
 * @returns {{ menuCollapsed: boolean, mobileMenuOpen: boolean }}
 */
export function resetMenuState() {
    return { menuCollapsed: false, mobileMenuOpen: false };
}
