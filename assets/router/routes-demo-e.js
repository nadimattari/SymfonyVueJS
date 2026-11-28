/**
 * Fifth Sakai demo batch: input and invalid state pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoERoutes() {
    return [
        {
            path: "uikit/input",
            name: "input",
            meta: { title: "Input" },
            component: () => import("../views/uikit/Input.vue"),
        },
        {
            path: "uikit/invalidstate",
            name: "invalidstate",
            meta: { title: "Invalid State" },
            component: () => import("../views/uikit/InvalidState.vue"),
        },
    ];
}
