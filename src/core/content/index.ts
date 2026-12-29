import { buildCatalog } from "./catalog.ts";
import { contentFiles } from "./files.ts";

export * from "./catalog.ts";
export type * from "./schema.ts";
export const catalog = buildCatalog(contentFiles);
