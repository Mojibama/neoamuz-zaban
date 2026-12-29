// Ids stored in learners' progress must survive every content change.
import { readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

export function releasedIdProblems(catalog, course = read("../src/legacy/en-fr/course.json"), units = read("../src/legacy/en-fr/path.json")) {
  const released = read("./released-ids.json");
  const problems = [];
  const present = new Set(course.lessons.map((l) => l.id));
  for (const id of released.legacyLessons) if (!present.has(id)) problems.push(`released lesson "${id}" is missing from the original course`);
  const topics = new Set(units.flatMap((u) => u.steps.map((s) => s.id)));
  for (const id of released.legacySteps) if (!topics.has(id)) problems.push(`released topic "${id}" is missing from the original course`);
  if (units.length * 6 < released.legacyRoadmapStops.length) problems.push("released roadmap stops are missing: units were removed");
  // The new English to French lessons share a progress record with the old course.
  const taken = new Set([...released.legacyLessons, ...released.legacySteps, ...released.legacyRoadmapStops]);
  for (const lesson of catalog.lessons.values()) {
    if (lesson.path !== "en-fr") continue;
    const ids = [lesson.id, ...lesson.stages.flatMap((s) => s.exercises.map((e) => e.id))];
    for (const id of ids) if (taken.has(id)) problems.push(`lesson "${lesson.id}" reuses the released id "${id}"`);
  }
  return problems;
}
