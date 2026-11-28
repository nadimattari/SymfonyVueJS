import { createRouter, createWebHistory } from "vue-router";

import AppLayout from "../layout/AppLayout.vue";
import HomeView from "../views/HomeView.vue";
import NotFoundView from "../views/NotFoundView.vue";
import { createRouteTitleHandler } from "./accessibility.js";
import { createAppRoutes } from "./routes.js";

// HTML5 history mode requires the Symfony/Caddy fallback already covered in T7.
// Source: https://router.vuejs.org/guide/essentials/history-mode
const router = createRouter({
    history: createWebHistory(),
    routes: createAppRoutes({ AppLayout, HomeView, NotFoundView }),
});

router.afterEach(createRouteTitleHandler(globalThis.document));

export default router;
