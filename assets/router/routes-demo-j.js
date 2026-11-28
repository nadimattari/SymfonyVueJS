/**
 * Tenth Sakai demo batch: media and nested menu pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoJRoutes() {
    return [
        {
            path: "uikit/media",
            name: "media",
            meta: { title: "Media" },
            component: () => import("../views/uikit/Media.vue"),
        },
    ];
}
