import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { createMemoryHistory, createRouter } from "vue-router";

import { createAppRoutes } from "../../assets/router/routes.js";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const source = readFileSync(join(projectRoot, "assets/views/pages/Source.vue"), "utf8");

function routerForTests() {
    return createRouter({
        history: createMemoryHistory(),
        routes: createAppRoutes({
            AppLayout: { template: "<div>layout</div>" },
            Dashboard: { template: "<div>dashboard</div>" },
            CrudDemo: { template: "<div>crud</div>" },
            NotFoundView: { template: "<div>not found</div>" },
        }),
    });
}

describe("Source page", () => {
    it("resolves inside the Sakai layout", () => {
        const route = routerForTests().resolve("/pages/source");

        assert.equal(route.name, "source");
        assert.equal(route.meta.title, "Source");
        assert.equal(route.matched.length, 2);
        assert.equal(typeof route.matched[1].components.default, "function");
    });

    it("links to this repository, upstream Sakai, and PrimeVue", () => {
        for (const href of [
            "https://github.com/nadimattari/SymfonyVueJS",
            "https://github.com/primefaces/sakai-vue",
            "https://primevue.dev/",
        ]) {
            assert.match(source, new RegExp(`href="${href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
        }

        assert.match(source, /<ul\b[^>]*\brole="list"[^>]*>/);
        assert.equal(source.match(/<a\b/g)?.length, 3);
        for (const anchor of source.match(/<a\b[\s\S]*?<\/a>/g) ?? []) {
            assert.match(anchor, /target="_blank"/);
            assert.match(anchor, /rel="noopener noreferrer"/);
            assert.match(anchor, /min-h-7/);
            assert.match(anchor, /class="sr-only">\(opens in a new tab\)<\/span>/);
        }
    });
});
