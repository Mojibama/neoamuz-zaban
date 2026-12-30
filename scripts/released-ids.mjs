// Released legacy identifiers are retained only to prevent accidental reuse in new material.
import { readFileSync } from "node:fs";
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
export function releasedIdProblems(_catalog, course = read("../src/courses/en-fr-a1.json")) {
  const released = read("./released-ids.json");
  const retired = new Set([...released.legacyLessons, ...released.legacySteps, ...released.legacyRoadmapStops]);
  const current = new Set(course.units.flatMap((unit) => unit.sections.flatMap((section) => [
    section.id, ...section.lessons, ...section.phrases.map((p) => p.id),
    ...section.dialogue.map((line) => line.id), ...section.exercises.map((exercise) => exercise.id),
  ])));
  return [...current].filter((id) => retired.has(id)).map((id) => `new course reuses retired progress id "${id}"`);
}
