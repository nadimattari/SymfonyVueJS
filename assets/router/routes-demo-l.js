/**
 * Twelfth Sakai demo batch: the landing page.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoLRoutes() {
    return [
        {
            path: "landing",
            name: "landing",
            meta: { title: "Landing" },
            component: () => import("../views/pages/Landing.vue"),
        },
    ];
}
