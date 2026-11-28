/**
 * Creates a router hook that keeps the document title descriptive after SPA navigation.
 *
 * @param {{ title: string }} documentLike
 * @param {string} [brandTitle]
 * @returns {(to: import("vue-router").RouteLocationNormalized) => void}
 */
export function createRouteTitleHandler(documentLike, brandTitle = "SymfonyVueJS") {
    return (to) => {
        documentLike.title = to.meta?.title ? `${to.meta.title} · ${brandTitle}` : brandTitle;
    };
}

/**
 * Creates a router hook that updates a polite live region after SPA navigation.
 *
 * @param {(message: string) => void} setMessage
 * @returns {(to: import("vue-router").RouteLocationNormalized) => void}
 */
export function createRouteAnnouncer(setMessage) {
    return (to) => {
        setMessage(to.meta?.title ?? "New page");
    };
}

/**
 * Moves focus into the new view so keyboard and screen-reader users follow navigation.
 *
 * @param {{ querySelector?: (selector: string) => unknown, focus?: () => void } | null | undefined} main
 * @returns {unknown}
 */
export function focusRouteContent(main) {
    const target = main?.querySelector?.("h1") ?? main;
    target?.focus?.();

    return target;
}
