import { createDemoARoutes } from "./routes-demo-a.js";
import { createDemoBRoutes } from "./routes-demo-b.js";
import { createDemoCRoutes } from "./routes-demo-c.js";
import { createDemoDRoutes } from "./routes-demo-d.js";
import { createDemoERoutes } from "./routes-demo-e.js";
import { createDemoFRoutes } from "./routes-demo-f.js";
import { createDemoGRoutes } from "./routes-demo-g.js";
import { createDemoHRoutes } from "./routes-demo-h.js";
import { createDemoIRoutes } from "./routes-demo-i.js";
import { createDemoJRoutes } from "./routes-demo-j.js";
import { createDemoKRoutes } from "./routes-demo-k.js";
import { createDemoLRoutes } from "./routes-demo-l.js";

/**
 * Builds the route table with injected components so it can be tested without
 * loading single-file components in Node.
 *
 * @param {{ AppLayout: object, Dashboard: object | (() => Promise<{ default: object }>), CrudDemo: object | (() => Promise<{ default: object }>), NotFoundView: object | (() => Promise<{ default: object }>) }} components
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createAppRoutes({ AppLayout, Dashboard, CrudDemo, NotFoundView }) {
    return [
        {
            path: "/",
            component: AppLayout,
            children: [
                ...createDemoARoutes({ Dashboard, CrudDemo }),
                ...createDemoBRoutes(),
                ...createDemoCRoutes(),
                ...createDemoDRoutes(),
                ...createDemoERoutes(),
                ...createDemoFRoutes(),
                ...createDemoGRoutes(),
                ...createDemoHRoutes(),
                ...createDemoIRoutes(),
                ...createDemoJRoutes(),
                ...createDemoKRoutes(),
                ...createDemoLRoutes(),
                { path: ":pathMatch(.*)*", name: "not-found", meta: { title: "Page not found" }, component: NotFoundView },
            ],
        },
    ];
}
