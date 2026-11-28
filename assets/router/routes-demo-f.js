/**
 * Sixth Sakai demo batch: tree and panel pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoFRoutes() {
    return [
        {
            path: "uikit/tree",
            name: "tree",
            meta: { title: "Tree" },
            component: () => import("../views/uikit/Tree.vue"),
        },
        {
            path: "uikit/panel",
            name: "panel",
            meta: { title: "Panel" },
            component: () => import("../views/uikit/Panels.vue"),
        },
    ];
}
