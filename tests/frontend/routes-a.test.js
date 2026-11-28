import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createMemoryHistory, createRouter } from "vue-router";

import { createDemoIdGuard } from "../../assets/router/routes-demo-a.js";
import { createAppRoutes } from "../../assets/router/routes.js";

const components = {
    AppLayout: { template: "<div>layout</div>" },
    Dashboard: { template: "<h1>dashboard</h1>" },
    CrudDemo: { template: "<h1>crud</h1>" },
    NotFoundView: { template: "<h1>not found</h1>" },
};

function routerForTests() {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: createAppRoutes(components),
    });

    router.beforeEach(createDemoIdGuard());

    return router;
}

describe("Sakai demo routes A", () => {
    it("renders the dashboard inside the Sakai layout", () => {
        const route = routerForTests().resolve("/");

        assert.equal(route.name, "dashboard");
        assert.equal(route.meta.title, "Dashboard");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(route.matched[1].components.default, components.Dashboard);
    });

    it("renders the CRUD demo inside the Sakai layout", () => {
        const route = routerForTests().resolve("/pages/crud");

        assert.equal(route.name, "crud");
        assert.equal(route.meta.title, "Demo records");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[1].components.default, components.CrudDemo);
    });

    it("reserves a guarded route for individual demos", () => {
        const route = routerForTests().resolve("/pages/crud/5");

        assert.equal(route.name, "demo-detail");
        assert.equal(route.meta.title, "Demo detail");
        assert.equal(route.meta.requiresDemoId, true);
        assert.equal(route.params.demoId, "5");
        assert.equal(route.matched[1].components.default, components.CrudDemo);
    });

    it("allows a positive integer demo id", async () => {
        const router = routerForTests();

        await router.push("/pages/crud/5");

        assert.equal(router.currentRoute.value.name, "demo-detail");
    });

    it("gives each demo id a distinct title for route announcements", async () => {
        const router = routerForTests();

        await router.push("/pages/crud/5");
        assert.equal(router.currentRoute.value.meta.title, "Demo detail 5");

        await router.push("/pages/crud/6");
        assert.equal(router.currentRoute.value.meta.title, "Demo detail 6");
    });

    it("redirects a non-numeric demo id to the CRUD demo", async () => {
        const router = routerForTests();

        await router.push("/pages/crud/not-a-number");

        assert.equal(router.currentRoute.value.name, "crud");
        assert.equal(router.currentRoute.value.path, "/pages/crud");
    });

    it("re-checks demo ids when only the route parameter changes", async () => {
        const router = routerForTests();

        await router.push("/pages/crud/5");
        await router.push("/pages/crud/0");

        assert.equal(router.currentRoute.value.name, "crud");
    });

    it("keeps the catch-all route for unknown paths", () => {
        const route = routerForTests().resolve("/does-not-exist");

        assert.equal(route.name, "not-found");
        assert.equal(route.matched[1].components.default, components.NotFoundView);
    });
});
