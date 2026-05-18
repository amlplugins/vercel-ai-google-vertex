/**
 * @amlplugins/vercel-ai-google-vertex
 *
 * Thin namespaced re-export of the native @ai-sdk/google-vertex SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Vercel AI SDK Google Vertex provider — Gemini/Claude/Llama models through Google Cloud Vertex AI endpoints.
 */

import * as _sdk from "@ai-sdk/google-vertex";
export * from "@ai-sdk/google-vertex";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
