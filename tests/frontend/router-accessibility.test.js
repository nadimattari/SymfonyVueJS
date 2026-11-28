import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
    createRouteAnnouncer,
    createRouteTitleHandler,
    focusRouteContent,
} from "../../assets/router/accessibility.js";

describe("route accessibility helpers", () => {
    it("sets a descriptive document title for a named route", () => {
        const documentLike = { title: "SymfonyVueJS" };
        const handleTitle = createRouteTitleHandler(documentLike);

        handleTitle({ meta: { title: "Page not found" } });

        assert.equal(documentLike.title, "Page not found · SymfonyVueJS");
    });

    it("falls back to the brand title when a route has no title", () => {
        const documentLike = { title: "Page not found · SymfonyVueJS" };
        const handleTitle = createRouteTitleHandler(documentLike);

        handleTitle({ meta: {} });

        assert.equal(documentLike.title, "SymfonyVueJS");
    });

    it("announces the destination through the live region", () => {
        const messages = [];
        const announce = createRouteAnnouncer((message) => messages.push(message));

        announce({ meta: { title: "Sakai shell ready" } });

        assert.deepEqual(messages, ["Sakai shell ready"]);
    });

    it("focuses the view heading after navigation", () => {
        const focused = [];
        const heading = { focus: () => focused.push("heading") };
        const main = {
            querySelector: (selector) => (selector === "h1" ? heading : null),
            focus: () => focused.push("main"),
        };

        const target = focusRouteContent(main);

        assert.equal(target, heading);
        assert.deepEqual(focused, ["heading"]);
    });

    it("focuses main when the view has no heading", () => {
        const focused = [];
        const main = {
            querySelector: () => null,
            focus: () => focused.push("main"),
        };

        const target = focusRouteContent(main);

        assert.equal(target, main);
        assert.deepEqual(focused, ["main"]);
    });
});
