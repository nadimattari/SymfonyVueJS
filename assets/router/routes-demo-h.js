/**
 * Eighth Sakai demo batch: table and list pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoHRoutes() {
    return [
        {
            path: "uikit/table",
            name: "table",
            meta: { title: "Table" },
            component: () => import("../views/uikit/Table.vue"),
        },
        {
            path: "uikit/list",
            name: "list",
            meta: { title: "List" },
            component: () => import("../views/uikit/List.vue"),
        },
    ];
}
