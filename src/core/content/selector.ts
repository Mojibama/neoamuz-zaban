/** What the path selector offers, worked out from the registry and the content. */
import { languages } from "../languages/registry.ts";
import { findPath, isPathAvailable, type Catalog } from "./catalog.ts";

export function canLearn(catalog: Catalog, source: string, target: string) {
  const path = findPath(catalog, source, target);
  return Boolean(path && isPathAvailable(catalog, path.id));
}

export const sourceOptions = (catalog: Catalog) =>
  languages.all().map((l) => ({ ...l, usable: languages.codes().some((target) => canLearn(catalog, l.code, target)) }));

export const targetOptions = (catalog: Catalog, source: string) =>
  languages.all().filter((l) => l.code !== source).map((l) => ({ ...l, usable: canLearn(catalog, source, l.code) }));
