import { createRouter, createWebHistory } from "vue-router";

import AppLayout from "../layout/AppLayout.vue";
import { createRouteTitleHandler } from "./accessibility.js";
import { createAppRoutes } from "./routes.js";

// HTML5 history mode requires the Symfony/Caddy fallback already covered in T7.
// Source: https://router.vuejs.org/guide/essentials/history-mode
//
// Route components are lazily imported so page code stays out of the initial bundle.
// Source: https://router.vuejs.org/guide/advanced/lazy-loading
const router = createRouter({
    history: createWebHistory(),
    routes: createAppRoutes({
        AppLayout,
        Dashboard: () => import("../views/Dashboard.vue"),
        NotFoundView: () => import("../views/NotFoundView.vue"),
    }),
});

router.afterEach(createRouteTitleHandler(globalThis.document));

export default router;
