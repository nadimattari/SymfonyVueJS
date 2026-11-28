/**
 * Builds the route table with injected components so it can be tested without
 * loading single-file components in Node.
 *
 * @param {{ AppLayout: object, HomeView: object, NotFoundView: object }} components
 * @returns {import("vue-router").RouteRecordRaw[]}
 */
export function createAppRoutes({ AppLayout, HomeView, NotFoundView }) {
    return [
        {
            path: "/",
            component: AppLayout,
            children: [
                { path: "", name: "home", meta: { title: "Sakai shell ready" }, component: HomeView },
                { path: ":pathMatch(.*)*", name: "not-found", meta: { title: "Page not found" }, component: NotFoundView },
            ],
        },
    ];
}
