import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { buildCatalog, isPathAvailable, pathLessons } from "../src/core/content/catalog.ts";
import { checkAnswer, normalize } from "../src/core/engine/check.ts";
import { language, languages } from "../src/core/languages/registry.ts";
import { BACKUP_KEY, BROKEN_KEY, STORAGE_KEY, guardStorage, migrate } from "../src/core/progress/model.ts";
import { AI_ACTIVITIES, buildPrompt } from "../src/lib/ai/prompt.ts";

const root = fileURLToPath(new URL("../src/content", import.meta.url));
const real = Object.fromEntries(
  readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".json")).map((f) => [f, JSON.parse(readFileSync(join(root, f), "utf8"))]),
);
const copy = () => structuredClone(real);
const errors = (files) => buildCatalog(files).issues.filter((i) => i.severity === "error").map((i) => i.message);
const lesson = (files) => files["demo/lesson.json"];

test("the first languages are registered; direction follows the script", () => {
  for (const code of ["en", "fr", "de", "fa", "ar"]) assert.ok(languages.has(code), code);
  assert.equal(language("fr").dir, "ltr");
  assert.equal(language("fa").dir, "rtl");
});

test("shipped content is valid; only en-fr can be studied", () => {
  const catalog = buildCatalog(real);
  assert.deepEqual(catalog.issues, []);
  assert.equal(isPathAvailable(catalog, "en-fr"), true);
  assert.equal(isPathAvailable(catalog, "en-fr-demo"), false);
  assert.equal(isPathAvailable(catalog, "fr-en"), false);
  assert.equal(pathLessons(catalog, "en-fr-demo").length, 0, "drafts stay hidden");
  assert.equal(pathLessons(catalog, "en-fr-demo", true).length, 1);
});

test("a path switched to the engine needs published lessons", () => {
  const files = copy();
  files["learning-paths/en-fr/path.json"].contentSource = "engine";
  files["learning-paths/en-fr/path.json"].bundledCourse = false;
  assert.equal(isPathAvailable(buildCatalog(files), "en-fr"), false);
});

const broken = {
  "unknown language code": [(f) => (f["demo/en.json"].language = "xx"), /language/],
  "unknown CEFR level": [(f) => (f["demo/concept.json"].level = "A3"), /level/],
  "duplicate concept id": [(f) => (f["demo/copy.json"] = f["demo/concept.json"]), /duplicate concept/],
  "duplicate exercise id": [(f) => (lesson(f).stages[7].exercises[0].id = "demo_ex_01"), /duplicate exercise/],
  "unknown concept": [(f) => (lesson(f).concepts = ["nope"]), /unknown concept/],
  "missing realization": [(f) => (f["demo/fr.json"].realizations = []), /no realization in "fr"/],
  "missing source explanation": [(f) => (f["demo/concept.json"].title = { fa: "x" }), /no en title/],
  "answer outside choices": [(f) => (lesson(f).stages[5].exercises[0].answer = 9), /outside the choices/],
  "blank without a gap": [(f) => (lesson(f).stages[5].exercises[1].sentence = "no gap"), /___/],
  "extra field": [(f) => (lesson(f).surprise = true), /surprise/],
  "same source and target": [(f) => (f["demo/path.json"].target = "en"), /must differ/],
  "unit lists a missing lesson": [(f) => f["demo/path.json"].units[0].lessons.push("ghost"), /unknown lesson/],
  "prerequisite loop": [(f) => (lesson(f).prerequisites = ["demo_lesson_001"]), /loop/],
  "no kind": [(f) => (f["demo/odd.json"] = {}), /kind/],
};
for (const [name, [damage, expected]] of Object.entries(broken)) {
  test(`validation rejects: ${name}`, () => {
    const files = copy();
    damage(files);
    const found = errors(files);
    assert.ok(found.some((m) => expected.test(m)), found.join(" | ") || "no error");
  });
}

test("every exercise type checks answers", () => {
  const all = buildCatalog(real).lessons.get("demo_lesson_001").stages.flatMap((s) => s.exercises);
  assert.equal(new Set(all.map((e) => e.type)).size, 11);
  for (const e of all) {
    const right = "choices" in e ? e.answer : "answers" in e ? ` ${e.answers[0].toUpperCase()}. ` : e.type === "build_sentence" ? e.answer : e.type === "matching" ? e.pairs : "";
    const graded = e.type !== "speaking" && e.type !== "conversation";
    assert.equal(checkAnswer(e, right).correct, graded ? true : null, e.type);
    if (graded) assert.equal(checkAnswer(e, "choices" in e ? 2 : e.type === "matching" ? [] : "wrong").correct, false, e.type);
  }
  assert.equal(normalize("J’ai  faim !"), "j'ai faim");
  assert.notEqual(normalize("a"), normalize("à"), "accents matter");
});

const old = { version: 1, state: { streak: 4, lastDay: "2026-12-27", pathDone: { "u1-x1": 100 }, quizScores: { "a1-1": 80 }, wrong: ["a1-1:0"],
  leitnerCards: [{ id: "l-1", target: "chat", base: "cat", box: 3, nextReview: "2026-12-30", created: "2026-12-01" }, { id: "l-0", fr: "pain", en: "bread", box: 1 }] } };

test("old progress moves to en-fr without loss", () => {
  const state = migrate(structuredClone(old.state), 1);
  const p = state.paths["en-fr"];
  assert.equal(p.streak, 4);
  assert.deepEqual(p.pathDone, old.state.pathDone);
  assert.deepEqual(p.quizScores, old.state.quizScores);
  assert.deepEqual(p.wrong, old.state.wrong);
  assert.deepEqual(p.leitnerCards.map((c) => [c.target, c.base, c.box, c.pathId]), [["chat", "cat", 3, "en-fr"], ["pain", "bread", 1, "en-fr"]]);
  assert.equal(state.migrationIssue, "");
});

test("fields that cannot be moved are reported", () => {
  const state = migrate({ streak: "many", pathDone: [], rounds: 2 }, 1);
  assert.match(state.migrationIssue, /streak/);
  assert.match(state.migrationIssue, /pathDone/);
  assert.equal(state.paths["en-fr"].rounds, 2);
});

function storage(initial) {
  const data = { ...initial };
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = v), removeItem: (k) => delete data[k] };
}

test("old data is backed up, unreadable data is set aside", () => {
  const raw = JSON.stringify(old);
  const good = storage({ [STORAGE_KEY]: raw });
  assert.equal(guardStorage(good), "");
  assert.equal(good.data[BACKUP_KEY], raw);
  const bad = storage({ [STORAGE_KEY]: "{oops" });
  assert.notEqual(guardStorage(bad), "");
  assert.equal(bad.data[BROKEN_KEY], "{oops");
  assert.equal(bad.data[STORAGE_KEY], undefined);
});

const context = { source: "en", target: "fr", sourceLevel: "B1", targetLevel: "A1", level: "A1", lessonTitle: "Title", vocabulary: ["mot"], mistakes: ["m"] };

test("AI prompt carries the rules and the lesson", () => {
  for (const activity of Object.keys(AI_ACTIVITIES)) {
    const prompt = buildPrompt(context, activity);
    for (const part of ["explanation, instruction, hint and piece of feedback in English", "practice itself in French", "other than English", "Never assume", "my level in it: B1", "level A1", "mot"])
      assert.ok(prompt.includes(part), `${activity}: ${part}`);
  }
  assert.match(buildPrompt({ ...context, source: "fr", target: "de" }, "review"), /feedback in French.*\n.*practice itself in German/);
});
