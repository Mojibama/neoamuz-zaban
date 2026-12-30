/**
 * The original English to French course, kept unchanged until the new content replaces it.
 * Only the pages gated by the path's "legacy" content source use it. See docs/MIGRATION.md.
 */
export { config } from "./en-fr/config";
export { default as pathData } from "./en-fr/path.json";
export { default as courseData } from "./en-fr/course.json";
export { default as expressionData } from "./en-fr/expressions.json";
export { default as verbData } from "./en-fr/verbs.json";
// vocab.json (CC BY-NC-SA 4.0) is deliberately not exported: it must not ship. See docs/LICENSING.md.
export { pronunciationKey } from "./en-fr/pronunciation";
