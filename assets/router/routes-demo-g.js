/**
 * Seventh Sakai demo batch: static auth pages.
 *
 * These routes are demo UI only; V1 has no auth store, guards, or redirects.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoGRoutes() {
    return [
        {
            path: "auth/login",
            name: "login",
            meta: { title: "Login" },
            component: () => import("../views/pages/auth/Login.vue"),
        },
        {
            path: "auth/access",
            name: "accessDenied",
            meta: { title: "Access Denied" },
            component: () => import("../views/pages/auth/Access.vue"),
        },
        {
            path: "auth/error",
            name: "error",
            meta: { title: "Error" },
            component: () => import("../views/pages/auth/Error.vue"),
        },
    ];
}
