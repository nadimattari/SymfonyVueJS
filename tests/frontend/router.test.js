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

describe("application routes", () => {
    it("renders the dashboard inside the Sakai layout", () => {
        const route = routerForTests().resolve("/");

        assert.equal(route.name, "dashboard");
        assert.equal(route.meta.title, "Dashboard");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(route.matched[1].components.default, components.Dashboard);
    });

    it("routes the form layout demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/formlayout");

        assert.equal(route.name, "formlayout");
        assert.equal(route.meta.title, "Form Layout");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the documentation demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/documentation");

        assert.equal(route.name, "documentation");
        assert.equal(route.meta.title, "Documentation");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the float label demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/floatlabel");

        assert.equal(route.name, "floatlabel");
        assert.equal(route.meta.title, "Float Label");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the button demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/button");

        assert.equal(route.name, "button");
        assert.equal(route.meta.title, "Button");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the input demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/input");

        assert.equal(route.name, "input");
        assert.equal(route.meta.title, "Input");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the invalid state demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/invalidstate");

        assert.equal(route.name, "invalidstate");
        assert.equal(route.meta.title, "Invalid State");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the tree demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/tree");

        assert.equal(route.name, "tree");
        assert.equal(route.meta.title, "Tree");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the panel demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/panel");

        assert.equal(route.name, "panel");
        assert.equal(route.meta.title, "Panel");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the table demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/table");

        assert.equal(route.name, "table");
        assert.equal(route.meta.title, "Table");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the list demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/uikit/list");

        assert.equal(route.name, "list");
        assert.equal(route.meta.title, "List");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the static login demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/auth/login");

        assert.equal(route.name, "login");
        assert.equal(route.meta.title, "Login");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the static access denied demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/auth/access");

        assert.equal(route.name, "accessDenied");
        assert.equal(route.meta.title, "Access Denied");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the static error demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/auth/error");

        assert.equal(route.name, "error");
        assert.equal(route.meta.title, "Error");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the empty page demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/pages/empty");

        assert.equal(route.name, "empty");
        assert.equal(route.meta.title, "Empty Page");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("routes the timeline demo behind the Sakai layout", () => {
        const route = routerForTests().resolve("/pages/timeline");

        assert.equal(route.name, "timeline");
        assert.equal(route.meta.title, "Timeline");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("renders unknown paths inside the same Sakai layout", () => {
        const route = routerForTests().resolve("/demos/5");

        assert.equal(route.name, "not-found");
        assert.equal(route.meta.title, "Page not found");
        assert.equal(route.matched.length, 2);
        assert.equal(route.matched[0].components.default, components.AppLayout);
        assert.equal(route.matched[1].components.default, components.NotFoundView);
    });
});
