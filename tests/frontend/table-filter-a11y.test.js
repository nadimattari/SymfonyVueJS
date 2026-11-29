import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const listSource = readFileSync(join(projectRoot, "assets/views/uikit/List.vue"), "utf8");
const tableSource = readFileSync(join(projectRoot, "assets/views/uikit/Table.vue"), "utf8");
const cssSource = readFileSync(join(projectRoot, "assets/styles/app.css"), "utf8");

describe("batch 7 accessibility follow-up", () => {
    it("keeps the visible cart label at the start of every accessible name", () => {
        const visibleLabels = [...listSource.matchAll(/:label="item\.inventoryStatus === 'OUTOFSTOCK' \? '([^']+)' : '([^']+)'"/g)];
        const ariaLabels = [
            ...listSource.matchAll(/:aria-label="item\.inventoryStatus === 'OUTOFSTOCK' \? `([^`]+): \$\{item\.name\}` : `([^`]+): \$\{item\.name\}`"/g),
        ];

        assert.equal(visibleLabels.length, 2);
        assert.equal(ariaLabels.length, 2);

        for (const [index, ariaLabel] of ariaLabels.entries()) {
            assert.equal(ariaLabel[1], visibleLabels[index][1]);
            assert.equal(ariaLabel[2], visibleLabels[index][2]);
            assert.match(ariaLabel[1], /^(Out of stock|Add to cart)$/);
            assert.match(ariaLabel[2], /^(Out of stock|Add to cart)$/);
        }
    });

    it("names the sort combobox from its visible label", () => {
        assert.match(listSource, /<label id="list-sort-label" for="list-sort"[^>]*>Sort products<\/label>/);
        assert.match(listSource, /input-id="list-sort"\s+aria-labelledby="list-sort-label"/);
    });

    it("announces zero-result filter counts in the existing status region", () => {
        assert.match(tableSource, /watch\(\s*filters,/);
        assert.match(tableSource, /total === 0\s*\?\s*"No customers match the current filters\."/);
        assert.match(tableSource, /<p id="table-status"[^>]*role="status">/);
    });

    it("makes the app background inert while a filter dialog is open", () => {
        assert.match(tableSource, /let openFilterDialogs = 0;/);
        assert.match(tableSource, /function markFilterBackgroundInert/);
        assert.match(tableSource, /function syncFilterDialogs/);
        assert.match(tableSource, /function releaseFilterDialogs/);
        assert.match(tableSource, /if \(child\.contains\(target\)\) \{\s*visit\(child\);/);
        assert.match(tableSource, /child\.setAttribute\("inert", ""\)/);
        assert.match(tableSource, /node\.removeAttribute\("inert"\)/);
        assert.match(tableSource, /new MutationObserver\(syncFilterDialogs\)/);
        assert.match(tableSource, /observe\(document\.body, \{ childList: true \}\)/);
        assert.match(tableSource, /filterDialogObserver\?\.disconnect\(\)/);
        assert.match(tableSource, /const trigger = filterTrigger;/);
        assert.match(tableSource, /requestAnimationFrame\(\(\) => trigger\?\.focus\(\)\)/);
        assert.doesNotMatch(tableSource, /onVnodeMounted/);
        assert.doesNotMatch(tableSource, /onUpdated: syncFilterDialogs/);
    });

    it("keeps the AA focus ring on portalled filter controls in both themes", () => {
        assert.match(cssSource, /\.p-datatable-filter-overlay :is\([^\n]+input[^\n]+\):focus-visible/);
        assert.match(cssSource, /\.p-datatable-filter-overlay :is\([^\n]+button[^\n]+\):focus-visible/);
        assert.match(cssSource, /outline: 2px solid var\(--color-emerald-700\)/);
        assert.match(cssSource, /\.p-dark \.p-datatable-filter-overlay/);
        assert.match(cssSource, /outline-color: var\(--color-emerald-400\)/);
    });
});
