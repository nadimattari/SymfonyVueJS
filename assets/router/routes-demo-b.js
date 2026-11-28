/**
 * Second Sakai demo batch: form layout and documentation pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoBRoutes() {
    return [
        {
            path: "uikit/formlayout",
            name: "formlayout",
            meta: { title: "Form Layout" },
            component: () => import("../views/uikit/FormLayout.vue"),
        },
        {
            path: "documentation",
            name: "documentation",
            meta: { title: "Documentation" },
            component: () => import("../views/utilities/Documentation.vue"),
        },
    ];
}
