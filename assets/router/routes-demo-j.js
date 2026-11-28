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
        {
            path: "uikit/menu",
            name: "menu",
            component: () => import("../views/uikit/Menu.vue"),
            children: [
                {
                    path: "",
                    name: "menu-personal",
                    meta: { title: "Menu — Personal" },
                    component: () => import("../views/uikit/menu/PersonalDemo.vue"),
                },
            ],
        },
    ];
}
