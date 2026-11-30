/**
 * Third Sakai demo batch: empty, timeline, and source pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoCRoutes() {
    return [
        {
            path: "pages/empty",
            name: "empty",
            meta: { title: "Empty Page" },
            component: () => import("../views/pages/Empty.vue"),
        },
        {
            path: "pages/timeline",
            name: "timeline",
            meta: { title: "Timeline" },
            component: () => import("../views/pages/Timeline.vue"),
        },
        {
            path: "pages/source",
            name: "source",
            meta: { title: "Source" },
            component: () => import("../views/pages/Source.vue"),
        },
    ];
}
