/**
 * Dashboard route for the SymfonyVueJS shell.
 *
 * Vue Router lazy component loading: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @param {{ Dashboard: object | (() => Promise<{ default: object }>) }} components
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDashboardRoutes({ Dashboard }) {
    return [
        {
            path     : "",
            name     : "dashboard",
            meta     : { title: "Dashboard" },
            component: Dashboard,
        },
    ];
}
