/**
 * Ninth Sakai demo batch: overlay, message, and file pages.
 *
 * Lazy loaders live with the route records so adding a batch does not require
 * another edit to the router entry point.
 * Source: https://router.vuejs.org/guide/advanced/lazy-loading
 */

/**
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoIRoutes() {
    return [
        {
            path: "uikit/overlay",
            name: "overlay",
            meta: { title: "Overlay" },
            component: () => import("../views/uikit/Overlay.vue"),
        },
        {
            path: "uikit/message",
            name: "message",
            meta: { title: "Message" },
            component: () => import("../views/uikit/Messages.vue"),
        },
        {
            path: "uikit/file",
            name: "file",
            meta: { title: "File" },
            component: () => import("../views/uikit/File.vue"),
        },
    ];
}
