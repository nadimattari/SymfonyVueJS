import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ApiError } from "../../assets/types/contracts.js";
import { getDemo, getDemos } from "../../assets/service/api.js";

const demo = {
    "@id": "/api/demos/5",
    "@type": "Demo",
    id: 5,
    name: "First demo",
    description: "The first seeded demo.",
    active: true,
};

const collection = {
    "@context": "/api/contexts/Demo",
    "@id": "/api/demos",
    "@type": "Collection",
    totalItems: 1,
    member: [demo],
};

const notFound = {
    "@context": "/api/contexts/Error",
    "@type": "Error",
    title: "An error occurred",
    detail: "Not Found",
    status: 404,
    type: "/errors/404",
};

function jsonResponse(body, status = 200) {
    return new globalThis.Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/ld+json" },
    });
}

describe("getDemos", () => {
    it("requests the collection with the JSON-LD Accept header and returns the API document", async (t) => {
        const fetchMock = t.mock.method(globalThis, "fetch", async () => jsonResponse(collection));

        const result = await getDemos();

        assert.equal(fetchMock.mock.callCount(), 1);
        assert.deepEqual(fetchMock.mock.calls[0].arguments, [
            "/api/demos",
            { headers: { Accept: "application/ld+json" } },
        ]);
        assert.deepEqual(result, collection);
    });

    it("throws an ApiError built from an API Platform error document", async (t) => {
        t.mock.method(globalThis, "fetch", async () => jsonResponse(notFound, 404));

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 404);
                assert.equal(error.title, "An error occurred");
                assert.equal(error.detail, "Not Found");
                assert.equal(error.type, "/errors/404");
                return true;
            },
        );
    });

    it("classifies a gateway error with a non-JSON body as Request failed", async (t) => {
        t.mock.method(
            globalThis,
            "fetch",
            async () =>
                new globalThis.Response("<html>Bad Gateway</html>", {
                    status: 502,
                    headers: { "content-type": "text/html" },
                }),
        );

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 502);
                assert.equal(error.title, "Request failed");
                assert.equal(error.detail, "The API returned HTTP 502.");
                return true;
            },
        );
    });

    it("classifies an empty error response as Request failed", async (t) => {
        t.mock.method(globalThis, "fetch", async () => new globalThis.Response(null, { status: 500 }));

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 500);
                assert.equal(error.title, "Request failed");
                return true;
            },
        );
    });

    it("classifies a JSON error without an envelope as Request failed", async (t) => {
        t.mock.method(globalThis, "fetch", async () => jsonResponse({ message: "nope" }, 404));

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 404);
                assert.equal(error.title, "Request failed");
                return true;
            },
        );
    });

    it("defaults the ApiError type when the server omits it", async (t) => {
        t.mock.method(
            globalThis,
            "fetch",
            async () =>
                jsonResponse(
                    { status: 500, title: "Server error", detail: "Boom" },
                    500,
                ),
        );

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.type, "");
                return true;
            },
        );
    });

    it("rejects a successful response that does not match the demo collection contract", async (t) => {
        t.mock.method(globalThis, "fetch", async () =>
            jsonResponse({
                totalItems: 1,
                member: [{ id: 5, name: "Broken demo" }],
            }),
        );

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 200);
                assert.equal(error.title, "Invalid response");
                assert.match(error.detail, /published contract/);
                return true;
            },
        );
    });

    it("rejects malformed JSON on a successful response as Invalid response", async (t) => {
        t.mock.method(
            globalThis,
            "fetch",
            async () =>
                new globalThis.Response("{not json", {
                    status: 200,
                    headers: { "content-type": "application/ld+json" },
                }),
        );

        await assert.rejects(
            () => getDemos(),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 200);
                assert.equal(error.title, "Invalid response");
                assert.match(error.detail, /could not be parsed/);
                return true;
            },
        );
    });
});

describe("getDemo", () => {
    it("encodes the item id in the request URL and returns the API document", async (t) => {
        const fetchMock = t.mock.method(globalThis, "fetch", async () => jsonResponse(demo));

        const result = await getDemo("a/b");

        assert.equal(fetchMock.mock.calls[0].arguments[0], "/api/demos/a%2Fb");
        assert.deepEqual(result, demo);
    });

    it("rejects an item response whose id is not an integer", async (t) => {
        t.mock.method(globalThis, "fetch", async () => jsonResponse({ ...demo, id: "5" }));

        await assert.rejects(
            () => getDemo(5),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.title, "Invalid response");
                return true;
            },
        );
    });

    it("wraps a network failure in an ApiError", async (t) => {
        t.mock.method(globalThis, "fetch", async () => {
            throw new Error("offline");
        });

        await assert.rejects(
            () => getDemo(5),
            (error) => {
                assert.ok(error instanceof ApiError);
                assert.equal(error.status, 0);
                assert.equal(error.title, "Network error");
                assert.equal(error.detail, "offline");
                return true;
            },
        );
    });
});
