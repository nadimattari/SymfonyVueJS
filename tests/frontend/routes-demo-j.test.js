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

describe("Sakai demo routes J", () => {
    it("renders /uikit/media inside the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/media");

        assert.equal(route.name, "media");
        assert.equal(route.meta.title, "Media");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    const menuRoutes = [
        { path: "/uikit/menu", name: "menu-personal", title: "Menu — Personal" },
        { path: "/uikit/menu/seat", name: "menu-seat", title: "Menu — Seat" },
        { path: "/uikit/menu/payment", name: "menu-payment", title: "Menu — Payment" },
        { path: "/uikit/menu/confirmation", name: "menu-confirmation", title: "Menu — Confirmation" },
    ];

    for (const expected of menuRoutes) {
        it(`keeps the Menu parent view on ${expected.path}`, () => {
            const route = routerForTests().resolve(expected.path);

            assert.equal(route.name, expected.name);
            assert.equal(route.meta.title, expected.title);
            assert.equal(route.matched.length, 3);
            assert.equal(route.matched[0].components.default, components.AppLayout);
            assert.equal(route.matched[1].name, "menu");
            assert.equal(typeof route.matched[1].components.default, "function");
            assert.equal(typeof route.matched[2].components.default, "function");
        });
    }

    it("keeps unknown paths on the unchanged catch-all", () => {
        const route = routerForTests().resolve("/does-not-exist");

        assert.equal(route.name, "not-found");
        assert.equal(route.matched[1].components.default, components.NotFoundView);
    });
});
