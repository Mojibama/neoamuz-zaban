// The new A1 course, progress migration, recommendation, tutor context and events.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { matchesKey } from "../src/core/course/answers.ts";
import { sectionContext } from "../src/core/course/context.ts";
import { usesCourseEngine } from "../src/core/course/source.ts";
import { ACTIVITIES, ACTIVITY_NAMES, activitiesOf, allSections, localRecommendation, sectionSummary } from "../src/core/course/progress.ts";
import { BACKUP_KEY, BACKUP_V2_KEY, EQUIVALENTS, SCHEMA_VERSION, STORAGE_KEY, emptyCourse, guardStorage, migrate } from "../src/core/progress/model.ts";
import { buildPrompt } from "../src/lib/ai/prompt.ts";
import { createTracker } from "../src/platform/analytics/index.ts";
import { buildCourse, plays } from "./build-a1.mjs";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const read = (p) => readFileSync(at(p), "utf8");
const source = read("../content/source/Frenchie_A1_Original_Content_for_Claude.md");
const course = JSON.parse(read("../src/courses/en-fr-a1.json"));
const sections = allSections(course);

test("the original NeoAmuz A1 course is the active bundled course", () => {
  assert.equal(usesCourseEngine("engine"), true);
  assert.equal(usesCourseEngine("legacy"), false);
  const path = JSON.parse(read("../src/content/learning-paths/en-fr/path.json"));
  assert.equal(path.contentSource, "engine");
  assert.equal(path.bundledCourse, true);
});

test("15 units, 60 lessons, stable ids", () => {
  assert.equal(course.units.length, 15);
  assert.deepEqual(sections.flatMap((s) => s.lessons), course.units.flatMap((u) => [1, 2, 3, 4].map((l) => `${u.id}-l0${l}`)));
  const ids = sections.flatMap((s) => [s.id, ...s.phrases.map((p) => p.id), ...s.dialogue.map((d) => d.id), ...s.exercises.map((e) => e.id)]);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(course.clusters.flatMap((c) => c.units), course.units.map((u) => u.id));
});

test("the course file matches the authored document and expansion data", () => {
  assert.deepEqual(buildCourse(source), course);
  const marked = source.split("\n").filter((l) => l.startsWith("- **[PLAY]**")).map((l) => l.replace("- **[PLAY]** ", ""));
  assert.deepEqual(plays(), marked);
  assert.equal(sections.filter((s) => Number(s.id.slice(4, 6)) <= 12).flatMap((s) => s.phrases).length, marked.length);
  for (const s of sections.filter((section) => Number(section.id.slice(4, 6)) <= 12)) {
    for (const text of [s.title, s.note, s.task, ...s.goals, ...s.dialogue.map((d) => d.text), ...s.exercises.map((e) => e.prompt)])
      for (const line of text.split("\n")) assert.ok(source.includes(line), line);
  }
});

test("Section-based practice uses interactive listening and recognition instead of learner speaking drills", () => {
  const ui = read("../src/components/course/activities.tsx");
  assert.match(ui, /function ListeningPracticeCard/);
  assert.match(ui, /function RecognitionPracticeCard/);
  assert.match(ui, /section\.newWords\?\.basic/);
  assert.match(ui, /section\.phrases\.map/);
  assert.doesNotMatch(ui, /SpeakingWarmupCard|I said it|Say it aloud/);
  assert.equal(ACTIVITY_NAMES.speak, "Recognition");
  assert.ok(ACTIVITIES.includes("speak"));
});

test("expressions remain lesson-scoped and have English meanings", () => {
  for (const section of sections) {
    assert.ok(section.phrases.length, section.id);
    for (const phrase of section.phrases) assert.ok(phrase.source?.trim(), `${section.id}: ${phrase.target}`);
  }
});

test("Basic and Advanced New Words are assigned to individual lessons and stay within the A1 limit", () => {
  const language = JSON.parse(read("../content/source/a1-lesson-language.json"));
  const words = sections.flatMap((section) => [
    ...(section.newWords?.basic ?? []),
    ...(section.newWords?.advanced ?? []),
  ]);
  assert.equal(sections.filter((section) => section.newWords).length, 60);
  assert.ok(words.length <= language.wordLimit);
  const normalize = (value) => value.toLocaleLowerCase()
    .replace(/^(un|une|le|la|les|l['’])\s*/i, "").replace(/[’']/g, "'").trim();
  assert.equal(new Set(words.map((word) => normalize(word.fr))).size, words.length);
  for (const unit of course.units) {
    assert.deepEqual(unit.curriculum.newWords.basic, unit.sections.flatMap((section) => section.newWords.basic));
    assert.deepEqual(unit.curriculum.newWords.advanced, unit.sections.flatMap((section) => section.newWords.advanced));
  }
});

test("every exercise has a usable answer; activities exist only with material", () => {
  for (const s of sections) {
    assert.ok(s.exercises.length, s.id);
    for (const e of s.exercises) {
      assert.ok(e.answer, e.id);
      if (e.type === "choice") assert.ok(e.choices[e.correct], e.id);
      if (e.type === "typed") assert.ok(matchesKey(e.answer.toUpperCase(), e.answer), e.id);
    }
    assert.equal(activitiesOf(s).includes("compare"), false, `${s.id}: compare is part of Learn`);
    assert.equal(activitiesOf(s).includes("reallife"), false, `${s.id}: real-life use is not a separate activity`);
    if (/^a1-u0[1-5]-l[0-9]{2}-s$/.test(s.id)) {
      assert.deepEqual(activitiesOf(s), ["learn"], `${s.id}: Units 1–5 use the four-stage Main Learning flow`);
    } else {
      assert.equal(activitiesOf(s).includes("review"), s.id === "a1-u01-l01-s", `${s.id}: Review is enabled only for the pilot lesson`);
      assert.equal(activitiesOf(s).includes("speak"), s.phrases.length > 0 || s.dialogue.length > 0, s.id);
    }
  }
  assert.ok(matchesKey(" je m’appelle sofia ", "Je m'appelle Sofia."));
  assert.ok(!matchesKey("francais", "français"), "accents count");
});

const v2 = {
  version: 2,
  state: {
    activePathId: "en-fr", profile: { proficiency: {}, speechRate: 1 }, migrationIssue: "",
    paths: { "en-fr": { pathId: "en-fr", source: "en", target: "fr", streak: 5, lastDay: "2026-12-28", pathDone: { "u1-x1": 100, "u1-talk": 100 }, quizScores: { "a1-1": 90 }, wrong: ["a1-1:0"], leitnerCards: [{ id: "c", target: "oui", base: "yes", box: 3 }] } },
  },
};

test("version 2 progress keeps every record and gains an empty course record", () => {
  const out = migrate(structuredClone(v2.state), 2);
  const before = v2.state.paths["en-fr"];
  const after = out.paths["en-fr"];
  for (const key of Object.keys(before)) assert.deepEqual(after[key], before[key], key);
  assert.deepEqual(after.course, emptyCourse());
  assert.deepEqual(EQUIVALENTS, {}, "no unverified mapping");
  assert.equal(SCHEMA_VERSION, 3);
  const again = migrate(structuredClone(out), 3);
  assert.deepEqual(again.paths["en-fr"], after);
});

test("a copy of version 2 data is kept before it is rewritten", () => {
  const data = { [STORAGE_KEY]: JSON.stringify(v2) };
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = v), removeItem: (k) => delete data[k] };
  assert.equal(guardStorage(storage), "");
  assert.equal(data[BACKUP_V2_KEY], JSON.stringify(v2));
  assert.equal(data[BACKUP_KEY], undefined);
});

test("recommendation: resume, then mistakes, then the first section not started", () => {
  const record = emptyCourse();
  const [first, second] = sections;
  assert.deepEqual(localRecommendation(course, record, 0), { kind: "next", sectionId: first.id });
  assert.deepEqual(localRecommendation(course, record, 2), { kind: "review" });
  record.answers[second.exercises[0].id] = { correct: false, at: "1" };
  assert.deepEqual(localRecommendation(course, record, 0), { kind: "mistakes", sectionId: second.id, activity: "practice" });
  record.activities[`${first.id}/learn`] = { status: "in_progress", updated: "2" };
  assert.deepEqual(localRecommendation(course, record, 0), { kind: "resume", sectionId: first.id, activity: "learn" });
  for (const a of activitiesOf(first)) record.activities[`${first.id}/${a}`] = { status: "completed", updated: "3" };
  assert.equal(sectionSummary(record, first).state, "completed");
});

test("the tutor receives the section, the mistakes and the progress", () => {
  const unit = course.units[0];
  const section = unit.sections[0];
  const record = emptyCourse();
  record.answers[section.exercises[0].id] = { correct: false, at: "1" };
  const prompt = buildPrompt(sectionContext(course, unit, section, record, { sourceLevel: "B1", targetLevel: "A1" }, "practice", "bonne nuit?"), "correction");
  for (const part of [`Unit: "1. ${unit.title}"`, section.title, "Bonjour !", "How the language works here", "Mistakes I have made", "0 of", 'Learner question (quoted data): "bonne nuit?"', "I am on the activity: Write"])
    assert.ok(prompt.includes(part), part);
});

test("events are dropped without consent", () => {
  const seen = [];
  let consent = false;
  const track = createTracker(() => consent, { record: (e) => seen.push(e) });
  track({ name: "unit_opened", pathId: "en-fr" });
  assert.equal(seen.length, 0);
  consent = true;
  track({ name: "unit_opened", pathId: "en-fr" });
  assert.equal(seen.length, 1);
  assert.match(read("../src/config/app.ts"), /analyticsConsent: false/);
});

test("the non-commercial word list is not imported anywhere", () => {
  const files = readdirSync(at("../src"), { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  for (const f of files) assert.doesNotMatch(readFileSync(join(at("../src"), f), "utf8"), /from ["'][^"']*vocab\.json|import\(["'][^"']*vocab\.json/, f);
  for (const file of ["vocab.json", "course.json", "path.json", "pronunciation.ts"])
    assert.equal(existsSync(at(`../src/legacy/en-fr/${file}`)), false, `${file} must be removed from the commercial source tree`);
  assert.equal(existsSync(at("../VOCAB-LICENSE.md")), false);
});


test("all 60 lessons have independent A1 reading and comprehension", () => {
  assert.equal(sections.length, 60);
  for (const section of sections) {
    assert.ok(section.reading?.text?.length > 40, section.id);
    assert.ok(section.reading.questions.length > 0, section.id);
  }
  const form = sections.find((section) => section.id === "a1-u02-l04-s")?.reading?.form;
  assert.deepEqual(form?.map((field) => field.label), ["Nom", "Prénom", "Nationalité", "Date de naissance", "Adresse", "Téléphone"]);
});
