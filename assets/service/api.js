import {
    ApiError,
    isDemo,
    isDemoCollection,
    isErrorEnvelope,
} from "../types/contracts.js";

/**
 * @typedef {import("../types/contracts.js").Demo} Demo
 * @typedef {import("../types/contracts.js").DemoCollection} DemoCollection
 */

const ACCEPT_HEADER = "application/ld+json";

/**
 * @param {string} path
 * @returns {string}
 */
export function apiUrl(path) {
    return `/api${path}`;
}

/**
 * @template T
 * @param {string} path
 * @param {(value: unknown) => value is T} isValid
 * @returns {Promise<T>}
 */
async function request(path, isValid) {
    let response;

    try {
        response = await globalThis.fetch(apiUrl(path), {
            headers: { Accept: ACCEPT_HEADER },
        });
    } catch (cause) {
        throw new ApiError({
            status: 0,
            title: "Network error",
            detail: cause instanceof Error ? cause.message : "The API request failed.",
        });
    }

    if (!response.ok) {
        let problem = null;

        try {
            problem = await response.json();
        } catch {
            // Non-JSON error bodies are common at proxies; fall back to the HTTP status.
        }

        if (isErrorEnvelope(problem)) {
            throw new ApiError(problem);
        }

        throw new ApiError({
            status: response.status,
            title: "Request failed",
            detail: `The API returned HTTP ${response.status}.`,
        });
    }

    let body;

    try {
        body = await response.json();
    } catch {
        throw new ApiError({
            status: response.status,
            title: "Invalid response",
            detail: "The API returned a response that could not be parsed as JSON.",
        });
    }

    if (!isValid(body)) {
        throw new ApiError({
            status: response.status,
            title: "Invalid response",
            detail: "The API response did not match the published contract.",
        });
    }

    return body;
}

/**
 * @returns {Promise<DemoCollection>}
 */
export async function getDemos() {
    return request("/demos", isDemoCollection);
}

/**
 * @param {number|string} id
 * @returns {Promise<Demo>}
 */
export async function getDemo(id) {
    return request(`/demos/${encodeURIComponent(String(id))}`, isDemo);
}
