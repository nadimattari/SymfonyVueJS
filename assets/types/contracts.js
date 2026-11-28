/**
 * Stable subset of the API Platform Demo representation consumed by the SPA.
 * JSON-LD metadata is preserved by the client but is not part of the stable contract.
 *
 * @typedef {object} Demo
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {boolean} active
 */

/**
 * @typedef {object} DemoCollection
 * @property {number} totalItems
 * @property {Demo[]} member
 */

/**
 * Shared client-facing error envelope. The server's RFC 7807 fields are the
 * stable source; debug-only fields such as `trace` are ignored.
 *
 * @typedef {object} ErrorEnvelope
 * @property {number} status
 * @property {string} title
 * @property {string} detail
 * @property {string} [type]
 */

export class ApiError extends Error {
    /**
     * @param {ErrorEnvelope} envelope
     */
    constructor(envelope) {
        super(envelope.detail);
        this.name = "ApiError";
        this.status = envelope.status;
        this.title = envelope.title;
        this.detail = envelope.detail;
        this.type = envelope.type ?? "";
    }
}

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * @param {unknown} value
 * @returns {value is Demo}
 */
export function isDemo(value) {
    return (
        isRecord(value) &&
        Number.isInteger(value.id) &&
        typeof value.name === "string" &&
        typeof value.description === "string" &&
        typeof value.active === "boolean"
    );
}

/**
 * @param {unknown} value
 * @returns {value is DemoCollection}
 */
export function isDemoCollection(value) {
    return (
        isRecord(value) &&
        Number.isInteger(value.totalItems) &&
        Array.isArray(value.member) &&
        value.member.every(isDemo)
    );
}

/**
 * @param {unknown} value
 * @returns {value is ErrorEnvelope}
 */
export function isErrorEnvelope(value) {
    return (
        isRecord(value) &&
        Number.isInteger(value.status) &&
        typeof value.title === "string" &&
        typeof value.detail === "string" &&
        (value.type === undefined || typeof value.type === "string")
    );
}
