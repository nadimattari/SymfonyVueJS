/**
 * Fourth Sakai demo batch: float label and button pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoDRoutes() {
    return [
        {
            path: "uikit/floatlabel",
            name: "floatlabel",
            meta: { title: "Float Label" },
            component: () => import("../views/uikit/FloatLabel.vue"),
        },
        {
            path: "uikit/button",
            name: "button",
            meta: { title: "Button" },
            component: () => import("../views/uikit/Button.vue"),
        },
    ];
}
