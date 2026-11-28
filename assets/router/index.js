import { createRouter, createWebHistory } from "vue-router";

import AppLayout from "../layout/AppLayout.vue";
import { createRouteTitleHandler } from "./accessibility.js";
import { createDemoIdGuard } from "./routes-demo-a.js";
import { createAppRoutes } from "./routes.js";

// HTML5 history mode requires the Symfony/Caddy fallback already covered in T7.
// Source: https://router.vuejs.org/guide/essentials/history-mode
//
// Route components are lazily imported so the PrimeVue demo pages are not in
// the initial bundle. Source: https://router.vuejs.org/guide/advanced/lazy-loading
const router = createRouter({
    history: createWebHistory(),
    routes: createAppRoutes({
        AppLayout,
        Dashboard: () => import("../views/Dashboard.vue"),
        CrudDemo: () => import("../views/CrudDemo.vue"),
        NotFoundView: () => import("../views/NotFoundView.vue"),
    }),
});

// A global guard re-checks ids even when only the :demoId parameter changes.
// Source: https://router.vuejs.org/guide/advanced/navigation-guards
router.beforeEach(createDemoIdGuard());

router.afterEach(createRouteTitleHandler(globalThis.document));

export default router;
