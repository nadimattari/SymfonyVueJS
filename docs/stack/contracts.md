# Frontend API contract

OpenAPI at `/api/docs.json` is the source of truth. This document describes how the
JavaScript client consumes that API; it does not replace or duplicate the generated
schema. JSDoc types live in `assets/types/contracts.js` so the later TypeScript
conversion can be mechanical.

## Endpoints consumed in V1

| Method | Path                | Accept                 | Success response                         |
|--------|---------------------|------------------------|------------------------------------------|
| `GET`  | `/api/demos`        | `application/ld+json`  | JSON-LD demo collection                  |
| `GET`  | `/api/demos/{id}`   | `application/ld+json`  | JSON-LD demo item                        |

The demo API is read-only. Both operations are GETs; the client never issues a
state-changing request against these endpoints.

`assets/service/api.js` exposes:

- `getDemos()` → `Promise<DemoCollection>`
- `getDemo(id)` → `Promise<Demo>`, with `id` URL-encoded
- `apiUrl(path)` → same-origin `/api${path}` URL builder

Successful responses are returned unchanged, including JSON-LD metadata. The JSDoc
types describe the stable fields the SPA relies on: `id`, `name`, `description`, and
`active` for a demo, plus `totalItems` and `member` for a collection.

## Request and error flow

```mermaid
flowchart TD
    Caller["Vue caller"] --> Client["assets/service/api.js"]
    Client --> API["GET /api/demos or /api/demos/{id}"]
    API -->|"2xx and valid shape"| Data["Demo or DemoCollection"]
    API -->|"non-2xx"| Problem["API Platform RFC 7807 error"]
    API -->|"2xx but invalid shape"| Invalid["ApiError: Invalid response"]
    Problem --> Normalized["ApiError: status, title, detail, type"]
    Client -.->|"fetch failure"| Network["ApiError: Network error"]
```

## Shared error envelope

API Platform 5 returns RFC 7807-style problem details. The client normalizes the
stable fields into an `ApiError` and ignores environment-specific debug fields such
as `trace`.

```json
{
    "status": 404,
    "title": "An error occurred",
    "detail": "Not Found",
    "type": "/errors/404"
}
```

| Field    | Client type | Meaning                                      |
|----------|-------------|----------------------------------------------|
| `status` | `number`    | HTTP status; `0` for a network failure       |
| `title`  | `string`    | Short problem summary                        |
| `detail` | `string`    | Human-readable explanation                   |
| `type`   | `string`    | Problem-type URI; empty when not provided    |

Every client failure uses the same `ApiError` shape:

- HTTP error with a valid problem document: fields come from the server.
- HTTP error without a valid problem document: `title` is `Request failed`.
- 2xx response that violates the JSDoc contract: `title` is `Invalid response`.
- `fetch` rejection: `status` is `0` and `title` is `Network error`.

Consumers must branch on `ApiError` properties rather than parsing response bodies
themselves.

## Verification

- `make npm-test` runs the `node:test` suite in `sf-node`.
- `make npm-lint` runs ESLint in `sf-node`.
- `make dev-test` keeps the PHP/OpenAPI side green.
