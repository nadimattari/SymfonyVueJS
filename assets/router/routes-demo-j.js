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
                {
                    path: "seat",
                    name: "menu-seat",
                    meta: { title: "Menu — Seat" },
                    component: () => import("../views/uikit/menu/SeatDemo.vue"),
                },
                {
                    path: "payment",
                    name: "menu-payment",
                    meta: { title: "Menu — Payment" },
                    component: () => import("../views/uikit/menu/PaymentDemo.vue"),
                },
                {
                    path: "confirmation",
                    name: "menu-confirmation",
                    meta: { title: "Menu — Confirmation" },
                    component: () => import("../views/uikit/menu/ConfirmationDemo.vue"),
                },
            ],
        },
    ];
}
