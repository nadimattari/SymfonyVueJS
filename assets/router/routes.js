import { createDashboardRoutes } from "./routes-dashboard.js";

/**
 * Builds the route table with injected components so it can be tested without
 * loading single-file components in Node.
 *
 * @param {{ AppLayout: object, Dashboard: object | (() => Promise<{ default: object }>), NotFoundView: object | (() => Promise<{ default: object }>) }} components
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createAppRoutes({ AppLayout, Dashboard, NotFoundView }) {
    return [
        {
            path: "/",
            component: AppLayout,
            children: [
                ...createDashboardRoutes({ Dashboard }),
                { path: ":pathMatch(.*)*", name: "not-found", meta: { title: "Page not found" }, component: NotFoundView },
            ],
        },
    ];
}
