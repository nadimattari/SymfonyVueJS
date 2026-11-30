import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

describe("Recent Sales widget images", () => {
    it("renders product thumbnails from CSP-safe inline SVG data URIs", () => {
        const source = readFileSync(
            join(projectRoot, "assets/components/dashboard/RecentSalesWidget.vue"),
            "utf8",
        );

        assert.doesNotMatch(source, /<img[^>]*\b(?:src|:src)="https?:\/\//);
        assert.match(source, /data:image\/svg\+xml/);
        assert.match(source, /encodeURIComponent\(/);
        assert.match(source, /:src="[^"]*productImage\(slotProps\.data\)/);
        assert.match(source, /:alt="`Product image for \$\{slotProps\.data\.name\}`"/);
        assert.match(source, /<template v-if="slotProps\.data">/);
    });
});
