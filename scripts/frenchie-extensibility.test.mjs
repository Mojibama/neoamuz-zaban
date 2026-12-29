// A sixth language, added with one definition and JSON files; no engine code is touched.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { buildCatalog, findPath, isPathAvailable, pathLessons, vocabEntries } from "../src/core/content/catalog.ts";
import { sourceOptions, targetOptions } from "../src/core/content/selector.ts";
import { checkAnswer, joinTiles, normalize, tiles } from "../src/core/engine/check.ts";
import { createRegistry, language, languages } from "../src/core/languages/registry.ts";
import { emptyPath } from "../src/core/progress/model.ts";
import { buildPrompt } from "../src/lib/ai/prompt.ts";

const read = (relative) => {
  const root = fileURLToPath(new URL(relative, import.meta.url));
  return Object.fromEntries(
    readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".json")).map((f) => [f, JSON.parse(readFileSync(join(root, f), "utf8"))]),
  );
};
const { "definition.json": chinese, ...fixture } = read("./fixtures/sixth-language");
const files = { ...read("../src/content"), ...fixture };
const errors = (input) => buildCatalog(input).issues.filter((i) => i.severity === "error");

test("before registration the new content is rejected, and the rest still works", () => {
  const catalog = buildCatalog(files);
  assert.ok(catalog.issues.some((i) => /unknown language code "zh-Hans"/.test(i.message)));
  assert.equal(isPathAvailable(catalog, "en-zh-Hans"), false);
  assert.equal(isPathAvailable(catalog, "en-fr"), true);
});

test("one registration makes schema, localisation and selector accept it", () => {
  const before = languages.codes().length;
  languages.register(chinese);
  assert.equal(languages.codes().length, before + 1);
  assert.deepEqual(errors(files), []);
  const catalog = buildCatalog(files);
  assert.equal(findPath(catalog, "en", "zh-Hans").id, "en-zh-Hans");
  assert.equal(pathLessons(catalog, "en-zh-Hans").length, 1);
  assert.equal(targetOptions(catalog, "en").find((l) => l.code === "zh-Hans").usable, true);
  assert.equal(targetOptions(catalog, "fr").find((l) => l.code === "zh-Hans").usable, false);
  assert.ok(sourceOptions(catalog).some((l) => l.code === "zh-Hans" && !l.usable));
  assert.equal(vocabEntries(catalog, catalog.paths.get("en-zh-Hans"), ["fx_zh_w"])[0].target, "zh-Hans");
  // It can also be the language of explanation.
  const localised = structuredClone(files);
  localised["concept.json"].title["zh-Hans"] = "占位";
  assert.deepEqual(errors(localised), []);
});

test("languages come from the path's metadata, never from its id", () => {
  const renamed = structuredClone(files);
  renamed["path.json"].id = renamed["lesson.json"].path = "course_7";
  const catalog = buildCatalog(renamed);
  assert.equal(findPath(catalog, "en", "zh-Hans").id, "course_7");
  const record = emptyPath("pt-BR-zh-Hans", { source: "pt-BR", target: "zh-Hans" });
  assert.deepEqual([record.source, record.target], ["pt-BR", "zh-Hans"]);
});

test("metadata for speech, and the AI prompt", () => {
  assert.equal(language("zh-Hans").ttsLang, "zh-CN");
  assert.equal(language("zh-Hans").dir, "ltr");
  assert.equal(language("zh-Hans").spaced, false);
  const prompt = buildPrompt({ source: "en", target: "zh-Hans", sourceLevel: "B2", targetLevel: "A1", level: "A1", lessonTitle: "t" }, "conversation");
  assert.match(prompt, /learning Chinese \(Simplified\)/);
  assert.match(prompt, /in its own script \(Han \(simplified\)\)/);
});

test("answers in a script without spaces", () => {
  const catalog = buildCatalog(files);
  const [build, translate] = catalog.lessons.get("fx_zh_lesson").stages[1].exercises;
  assert.deepEqual(tiles(build.answer, "zh-Hans"), ["甲乙", "丙丁"]);
  assert.equal(checkAnswer(build, joinTiles(["甲乙", "丙丁"], "zh-Hans"), "zh-Hans").correct, true);
  assert.equal(checkAnswer(translate, "甲乙丙丁。", "zh-Hans").correct, true);
  assert.equal(checkAnswer(translate, "丙丁甲乙", "zh-Hans").correct, false);
  assert.ok(tiles("我喜欢学习中文。", "zh-Hans").length > 1, "cut into words by the device");
});

test("other scripts and tags can be registered", () => {
  const registry = createRegistry([]);
  const add = (code, script) => registry.register({ code, script, nativeName: code, englishName: code, ttsLang: code });
  for (const [code, script] of [["pt-BR", "Latn"], ["ru", "Cyrl"], ["he", "Hebr"], ["hi", "Deva"], ["zh-Hant", "Hant"], ["ja", "Jpan"], ["ko", "Hang"], ["th", "Thai"], ["es-419", "Latn"], ["sr-Cyrl-RS", "Cyrl"]])
    add(code, script);
  assert.equal(registry.get("he").dir, "rtl");
  assert.equal(registry.get("ko").spaced, true);
  assert.throws(() => add("pt-BR", "Latn"), /twice/);
  assert.throws(() => add("PT_br", "Latn"), /language tag/);
  assert.throws(() => add("xx", "Nope"), /script/);
  assert.equal(registry.get("qq").englishName, "qq", "unknown codes are not shown as English");
});

test("capitals and sentence marks follow the language", () => {
  assert.equal(normalize("DIŞ", "tr"), "dış");
  assert.equal(normalize("यह घर है।", "hi"), normalize("यह घर है", "hi"));
  assert.equal(normalize("هذا بيت؟", "ar"), "هذا بيت");
  assert.equal(normalize("これは本です。", "ja"), "これは本です");
});
