/**
 * First Sakai demo batch: Dashboard and CRUD-style demo pages.
 *
 * Vue Router guard return semantics (return a route location to redirect):
 * https://router.vuejs.org/guide/advanced/navigation-guards
 */

/**
 * Builds the non-auth guard for demo detail URLs. V1 excludes auth, so this
 * guard only rejects ids that cannot represent the integer Demo.id contract.
 *
 * @returns {(to: import("vue-router").RouteLocationNormalized) => true | { name: string }}
 */
export function createDemoIdGuard() {
    return (to) => {
        if (!to.meta?.requiresDemoId) {
            return true;
        }

        const rawId = Array.isArray(to.params.demoId) ? to.params.demoId[0] : to.params.demoId;
        const id = typeof rawId === "string" && /^\d+$/.test(rawId) ? Number(rawId) : Number.NaN;

        if (!Number.isSafeInteger(id) || id <= 0) {
            return { name: "crud" };
        }

        // Keep the title and route announcer distinct for param-only navigation.
        to.meta.title = `Demo detail ${id}`;

        return true;
    };
}

/**
 * @param {{ Dashboard: object | (() => Promise<{ default: object }>), CrudDemo: object | (() => Promise<{ default: object }>) }} components
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createDemoARoutes({ Dashboard, CrudDemo }) {
    return [
        {
            path: "",
            name: "dashboard",
            meta: { title: "Dashboard" },
            component: Dashboard,
        },
        {
            path: "pages/crud",
            name: "crud",
            meta: { title: "Demo records" },
            component: CrudDemo,
        },
        {
            path: "pages/crud/:demoId",
            name: "demo-detail",
            meta: { title: "Demo detail", requiresDemoId: true },
            component: CrudDemo,
        },
    ];
}
