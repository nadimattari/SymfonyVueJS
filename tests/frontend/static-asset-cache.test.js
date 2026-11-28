import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const environments = ["Caddyfile", "Caddyfile.uat", "Caddyfile.prod"];
const caddyfiles = environments.map((name) => ({
    name,
    source: readFileSync(join(projectRoot, "docker/caddy", name), "utf8"),
}));

const immutableValue = "public, max-age=31536000, immutable";
const approvedExtensions = [
    "css",
    "js",
    "mjs",
    "svg",
    "png",
    "jpg",
    "jpeg",
    "gif",
    "webp",
    "avif",
    "woff",
    "woff2",
    "ttf",
    "eot",
    "wasm",
];
const hashedPaths = [
    ...approvedExtensions.map((extension) => `/build/app-A1b2C3d4.${extension}`),
    "/build/assets/chunk-A1b2C3d4.js",
];
const unhashedPaths = [
    "/build/entrypoints.json",
    "/build/app.js",
    "/build/app-A1b2.js",
    "/build/app-A1b2C3d4.js.map",
    "/build/app-A1b2C3d4.txt",
    "/api/demos",
];

function namedMatcher(source) {
    for (const line of source.split("\n")) {
        const tokens = line.trim().split(/\s+/);
        if (tokens[0]?.startsWith("@") && tokens[1] === "path_regexp") {
            const pattern = tokens.at(-1).replace(/^["'`]|["'`]$/g, "");
            return { name: tokens[0], pattern };
        }
    }

    return null;
}

function handleBlocks(source) {
    const blocks = new Map();
    let current = null;
    let depth = 0;

    for (const line of source.split("\n")) {
        if (current === null) {
            const match = line.match(/^\s*handle\s+(\S*)\s*\{\s*$/);
            if (match) {
                current = { path: match[1], body: [] };
                depth = 1;
            }
            continue;
        }

        current.body.push(line);
        depth += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
        if (depth === 0) {
            blocks.set(current.path, current.body.join("\n"));
            current = null;
        }
    }

    return blocks;
}

function cacheControlHeaders(body) {
    return [...body.matchAll(/^\s*header\s+(\S+)\s+Cache-Control\s+"([^"]+)"\s*$/gm)].map(
        (match) => ({ matcher: match[1], value: match[2] }),
    );
}

describe("static asset cache headers", () => {
    it("matches only hashed build assets in every environment", () => {
        for (const { name, source } of caddyfiles) {
            const matcher = namedMatcher(source);

            assert.ok(matcher, `${name}: expected a named path_regexp matcher`);
            assert.match(
                matcher.pattern,
                /^\^\/build\/\.\+-\[A-Za-z0-9_-\]\{8,\}\\\.\(/,
                `${name}: unexpected match pattern ${matcher.pattern}`,
            );

            const pattern = new RegExp(matcher.pattern);
            for (const path of hashedPaths) {
                assert.match(path, pattern, `${name}: ${path} should be immutable`);
            }
            for (const path of unhashedPaths) {
                assert.doesNotMatch(path, pattern, `${name}: ${path} must not be immutable`);
            }
        }
    });

    it("applies cache headers only to hashed assets and entrypoints.json", () => {
        for (const { name, source } of caddyfiles) {
            const matcher = namedMatcher(source);
            const blocks = handleBlocks(source);
            const buildBlock = blocks.get("/build/*");

            assert.ok(buildBlock, `${name}: expected a /build/* handle block`);
            assert.match(buildBlock, /^\s*file_server\s*$/m, `${name}: /build/* must serve files`);

            const headers = cacheControlHeaders(buildBlock);
            assert.deepEqual(headers, [
                { matcher: matcher?.name, value: immutableValue },
                { matcher: "/build/entrypoints.json", value: "no-cache" },
            ]);

            for (const [path, body] of blocks) {
                if (path !== "/build/*") {
                    assert.doesNotMatch(
                        body,
                        /^\s*header\s+/m,
                        `${name}: ${path || "the fallback handler"} must not set headers`,
                    );
                }
            }
        }
    });

    it("leaves API, Mercure, assets, and fallback handlers unchanged", () => {
        for (const { name, source } of caddyfiles) {
            const blocks = handleBlocks(source);

            assert.match(blocks.get("/api/*") ?? "", /^\s*php_server\s*$/m, `${name}: API`);
            assert.match(blocks.get("/assets/*") ?? "", /^\s*file_server\s*$/m, `${name}: assets`);
            assert.match(blocks.get("") ?? "", /^\s*php_server\s*$/m, `${name}: fallback`);
            assert.match(
                blocks.get("/.well-known/mercure*") ?? "",
                /^\s*mercure\s*\{/m,
                `${name}: Mercure`,
            );
            assert.doesNotMatch(
                blocks.get("/.well-known/mercure*") ?? "",
                /^\s*(?:php_server|file_server)\s*$/m,
                `${name}: Mercure must remain a dedicated stream`,
            );
        }
    });
});
