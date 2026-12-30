import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const data = JSON.parse(readFileSync(`${root}/src/courses/ai-generated-a1-supplements.json`, "utf8"));

test("all 16 AI-assisted A1 lessons are included with unique stable IDs", () => {
  assert.equal(data.lessons.length, 16);
  assert.equal(new Set(data.lessons.map((lesson) => lesson.id)).size, 16);
  assert.ok(data.lessons.every((lesson) => /^a1-u0[1-4]-l0[1-4]$/.test(lesson.id)));
});

test("every supplemental lesson has learning slides and editorial provenance", () => {
  for (const lesson of data.lessons) {
    assert.ok(lesson.slides.length >= 6, `${lesson.id} has too few slides`);
    assert.ok(lesson.objectives.length, `${lesson.id} has no objectives`);
    assert.match(lesson.provenance, /generated with ChatGPT/);
    assert.ok(lesson.dialogues.length, `${lesson.id} has no dialogue material`);
  }
});

test("source Markdown files are retained and map to existing section lesson IDs", () => {
  const files = readdirSync(`${root}/content/ai-generated-a1`).filter((name) => name.endsWith(".md"));
  const course = JSON.parse(readFileSync(`${root}/src/courses/en-fr-a1.json`, "utf8"));
  assert.equal(files.length, 16);
  const sectionIds = new Set(course.units.flatMap((unit) => unit.sections.map((section) => section.id)));
  for (const lesson of data.lessons) {
    assert.ok(files.includes(lesson.sourceFile));
    assert.ok(sectionIds.has(lesson.sectionId), `${lesson.id} maps to a missing section ${lesson.sectionId}`);
  }
  assert.ok(data.lessons.some((lesson) => lesson.id !== lesson.sectionId.replace(/-s$/, "")), "Topic mapping should be explicit rather than positional");
});
