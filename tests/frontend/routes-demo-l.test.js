import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createMemoryHistory, createRouter } from "vue-router";

import { createAppRoutes } from "../../assets/router/routes.js";

const components = {
    AppLayout: { template: "<div>layout</div>" },
    Dashboard: { template: "<h1>dashboard</h1>" },
    CrudDemo: { template: "<h1>crud</h1>" },
    NotFoundView: { template: "<h1>not found</h1>" },
};

function routerForTests() {
    return createRouter({
        history: createMemoryHistory(),
        routes: createAppRoutes(components),
    });
}

describe("Sakai demo routes L", () => {
    it("renders /landing inside the Sakai layout", () => {
        const route = routerForTests().resolve("/landing");

        assert.equal(route.name, "landing");
        assert.equal(route.meta.title, "Landing");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("keeps unknown paths on the unchanged catch-all", () => {
        const route = routerForTests().resolve("/does-not-exist");

        assert.equal(route.name, "not-found");
        assert.equal(route.matched[1].components.default, components.NotFoundView);
    });
});
