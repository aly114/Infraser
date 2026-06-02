/**
 * @infraser/shared — the contract between the web frontend and the api backend.
 *
 * Every shape that crosses the wire (request bodies, responses, domain types)
 * is defined here once, as a Zod schema with an inferred TypeScript type, and
 * imported by BOTH apps/web and apps/api. Do not duplicate these types.
 */
export * from "./content.js";
export * from "./auth.js";
export * from "./api.js";
