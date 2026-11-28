/**
 * Eleventh Sakai demo batch: charts, misc, blocks, and icons pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoKRoutes() {
    return [
        {
            path: "uikit/charts",
            name: "charts",
            meta: { title: "Charts" },
            component: () => import("../views/uikit/Chart.vue"),
        },
        {
            path: "uikit/misc",
            name: "misc",
            meta: { title: "Misc" },
            component: () => import("../views/uikit/Misc.vue"),
        },
        {
            path: "blocks",
            name: "blocks",
            meta: { title: "Blocks" },
            component: () => import("../views/utilities/Blocks.vue"),
        },
        {
            path: "utilities/icons",
            name: "icons",
            meta: { title: "Icons" },
            component: () => import("../views/utilities/Icons.vue"),
        },
    ];
}
