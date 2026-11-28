import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const appSource = readFileSync(join(projectRoot, "assets/app.js"), "utf8");

describe("PrimeVue application services", () => {
    it("imports the bundled ToastService and ConfirmationService", () => {
        assert.match(appSource, /import\s+ToastService\s+from\s+"primevue\/toastservice";/);
        assert.match(appSource, /import\s+ConfirmationService\s+from\s+"primevue\/confirmationservice";/);
    });

    it("installs both services on the Vue application", () => {
        assert.match(appSource, /app\.use\(ToastService\);/);
        assert.match(appSource, /app\.use\(ConfirmationService\);/);
    });
});
