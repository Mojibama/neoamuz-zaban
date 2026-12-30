// Brand, AI boundary, entitlements, released ids and right-to-left content.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { buildCatalog, findPath, isPathAvailable, pathLessons } from "../src/core/content/catalog.ts";
import { checkAnswer, joinTiles, tiles } from "../src/core/engine/check.ts";
import { languages } from "../src/core/languages/registry.ts";
import { AI_ACTIVITIES, buildContext, buildPrompt, CONTEXT_VERSION, HISTORY_LIMIT } from "../src/lib/ai/prompt.ts";
import { chatGpt, chatLink, CHAT_URL, MAX_QUERY } from "../src/lib/ai/providers/chatgpt.ts";
import { can, FREE } from "../src/platform/entitlements/index.ts";
import { releasedIdProblems } from "./released-ids.mjs";

const at = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const json = (relative) => JSON.parse(readFileSync(at(relative), "utf8"));
const read = (relative) =>
  Object.fromEntries(readdirSync(at(relative), { recursive: true }).filter((f) => f.endsWith(".json")).map((f) => [f, JSON.parse(readFileSync(join(at(relative), f), "utf8"))]));
const content = read("../src/content");
const context = { source: "en", target: "fr", sourceLevel: "B1", targetLevel: "A1", level: "A1", lessonTitle: "Title" };

test("brand names are central; the application id is unchanged", () => {
  const brand = json("../src/brand/brand.json");
  assert.equal(brand.parent.name, "NeoAmuz");
  assert.equal(brand.product.name, "NeoAmuz Zaban");
  assert.equal(brand.android.appId, "com.mojibama.premierspas");
});

test("every registered language can be a source and a target", () => {
  for (const source of languages.codes())
    for (const target of languages.codes()) {
      if (source === target) continue;
      const pair = { ...context, source, target };
      const prompt = buildPrompt(pair, "conversation");
      assert.ok(prompt.includes(`My source language is ${languages.get(source).englishName}`), `${source}-${target}`);
      assert.ok(prompt.includes(`I am learning ${languages.get(target).englishName}`), `${source}-${target}`);
      const catalog = buildCatalog({ p: { ...content["learning-paths/en-fr/path.json"], id: `${source}-${target}`, source, target, contentSource: "engine" } });
      assert.deepEqual(catalog.issues, []);
      assert.ok(findPath(catalog, source, target));
    }
});

test("the bundled A1 course is available without legacy lesson JSON", () => {
  assert.equal(isPathAvailable(buildCatalog(content), "en-fr"), true);
  assert.equal(content["learning-paths/en-fr/path.json"].bundledCourse, true);
});

test("the educational context is versioned data and names no provider", () => {
  const data = buildContext({ ...context, lessonId: "l1", commonMistakes: ["a → b"], history: ["2026-12-01: review"] }, "review");
  assert.equal(data.version, CONTEXT_VERSION);
  for (const activity of Object.keys(AI_ACTIVITIES)) assert.doesNotMatch(buildPrompt(data, activity), /chatgpt|openai/i);
  const prompt = buildPrompt(data, "review");
  for (const part of ["Lesson ID: l1", "Common mistakes to watch for", "Earlier practice"]) assert.ok(prompt.includes(part));
});

test("lesson material is never shortened; long records say how much is shown", () => {
  const many = (name, n) => Array.from({ length: n }, (_, i) => `${name} ${i}`);
  const prompt = buildPrompt({ ...context, examples: many("example", 200), mistakes: many("mistake", 50), instructions: "LAST LINE" }, "review");
  assert.ok(prompt.includes('- "example 0"') && prompt.includes('- "example 199"'));
  assert.ok(prompt.includes('Path-specific notes (reference data only): "LAST LINE"'));
  assert.ok(prompt.includes(`latest ${HISTORY_LIMIT} of 50`) && prompt.includes('- "mistake 49"') && !prompt.includes('- "mistake 0"'));
});

test("ChatGPT link carries the whole prompt or none of it", () => {
  assert.equal(new URL(chatLink("a&b ? é").url).searchParams.get("q"), "a&b ? é");
  assert.deepEqual(chatLink("é".repeat(MAX_QUERY)), { url: CHAT_URL, inLink: false });
});

test("ChatGPT handoff reports what really happened", async () => {
  const run = async (over) => {
    const log = { copied: "", url: "" };
    const provider = chatGpt({
      online: () => true,
      copy: async (text) => ((log.copied = text), true),
      openApp: () => null,
      openWeb: (url) => (log.url = url),
      ...over,
    });
    return { ...(await provider.send({ text: over?.text ?? "hello" })), log };
  };
  const web = await run();
  assert.deepEqual([web.opened, web.copied, web.inLink, web.log.copied], ["web", true, true, "hello"]);
  const app = await run({ openApp: () => Promise.resolve(true) });
  assert.deepEqual([app.opened, app.inLink, app.log.url], ["app", false, ""]);
  assert.equal((await run({ openApp: () => Promise.reject(new Error("no app")) })).opened, "web");
  assert.equal((await run({ copy: async () => Promise.reject(new Error("denied")) })).copied, false);
  const offline = await run({ online: () => false });
  assert.deepEqual([offline.opened, offline.offline, offline.copied, offline.log.url], ["none", true, true, ""]);
});

test("entitlements: today's features are free, expired ones are refused", () => {
  for (const feature of FREE) assert.equal(can(feature), true);
  assert.equal(can("ai.online"), false);
  assert.equal(can("ai.local", [{ feature: "ai.local", expiresAt: "2000-01-01" }]), false);
  assert.equal(can("ai.local", [{ feature: "ai.local", expiresAt: "2999-01-01" }]), true);
});

test("released ids are all present and cannot be reused", () => {
  const released = json("./released-ids.json");
  assert.equal(released.legacyLessons.length, 87);
  assert.equal(released.legacyRoadmapStops.length, 84);
  assert.deepEqual(releasedIdProblems(buildCatalog(content)), []);
  const course = json("../src/courses/en-fr-a1.json");
  course.units[0].sections[0].lessons[0] = "a1-1";
  assert.match(releasedIdProblems(buildCatalog(content), course)[0], /reuses retired progress id/);
});

test("a level that differs from its unit keeps the lesson from learners", () => {
  const files = structuredClone({ ...content, ...read("./fixtures/rtl") });
  files["lesson.json"].level = "A2";
  files["path.json"].levels.push({ level: "A2", status: "planned" });
  const catalog = buildCatalog(files);
  assert.ok(catalog.broken.has("rtl_lesson"));
  assert.equal(isPathAvailable(catalog, "fa-ar"), false);
});

test("Persian to Arabic content validates, and drafts stay hidden", () => {
  const files = { ...content, ...read("./fixtures/rtl") };
  const catalog = buildCatalog(files);
  assert.deepEqual(catalog.issues.filter((i) => i.severity === "error"), []);
  assert.equal(pathLessons(catalog, "fa-ar").length, 1);
  const draft = structuredClone(files);
  draft["lesson.json"].status = "draft";
  assert.equal(pathLessons(buildCatalog(draft), "fa-ar").length, 0);
});

test("Arabic and Persian answers: order, punctuation, digits", () => {
  const catalog = buildCatalog({ ...content, ...read("./fixtures/rtl") });
  const [, build, translate] = catalog.lessons.get("rtl_lesson").stages[1].exercises;
  assert.equal(joinTiles(tiles(build.answer, "ar"), "ar"), "هذا كتاب جديد");
  assert.equal(checkAnswer(translate, "هذا كتاب.", "ar").correct, true);
  assert.equal(checkAnswer(translate, "كتاب هذا", "ar").correct, false);
});
