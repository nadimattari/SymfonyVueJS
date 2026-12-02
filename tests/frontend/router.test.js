import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createMemoryHistory, createRouter } from "vue-router";

import { createAppRoutes } from "../../assets/router/routes.js";

const components = {
    AppLayout: { template: "<div>layout</div>" },
    Dashboard: { template: "<h1>dashboard</h1>" },
    NotFoundView: { template: "<h1>not found</h1>" },
};

function routerForTests() {
    return createRouter({
        history: createMemoryHistory(),
        routes: createAppRoutes(components),
    });
}

describe("application routes", () => {
    it("renders the dashboard inside the app layout", () => {
        const route = routerForTests().resolve("/");

        assert.equal(route.name, "dashboard");
        assert.equal(route.meta.title, "Dashboard");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(route.matched[1].components.default, components.Dashboard);
    });

    it("renders unknown paths inside the same app layout", () => {
        const route = routerForTests().resolve("/does-not-exist");

        assert.equal(route.name, "not-found");
        assert.equal(route.meta.title, "Page not found");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(route.matched[1].components.default, components.NotFoundView);
    });
});
