// Checks every content file. Run: node scripts/validate-content.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCatalog, isPathAvailable } from "../src/core/content/catalog.ts";
import { releasedIdProblems } from "./released-ids.mjs";

const root = fileURLToPath(new URL("../src/content", import.meta.url));
const files = {};
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
  const file = join(entry.parentPath, entry.name);
  try {
    files[relative(root, file)] = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    files[relative(root, file)] = { kind: `invalid JSON: ${error.message}` };
  }
}
const catalog = buildCatalog(files);
for (const issue of catalog.issues) console.log(`${issue.severity.toUpperCase()}  ${issue.file}: ${issue.message}`);
for (const path of catalog.paths.values())
  console.log(`path ${path.id}: ${path.status}, ${path.contentSource}, ${isPathAvailable(catalog, path.id) ? "available" : "not available"}`);
const released = releasedIdProblems(catalog);
for (const problem of released) console.log(`ERROR  ${problem}`);
for (const path of catalog.paths.values()) {
  const own = [...catalog.lessons.values()].filter((l) => l.path === path.id);
  const drafts = own.filter((l) => l.status === "draft").length;
  if (own.length) console.log(`path ${path.id}: ${own.length - drafts} published, ${drafts} draft`);
}
const errors = catalog.issues.filter((i) => i.severity === "error").length + released.length;
console.log(`${Object.keys(files).length} files, ${catalog.lessons.size} lessons, ${errors} errors`);
process.exit(errors ? 1 : 0);
