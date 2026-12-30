import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../content/ai-generated-a1", import.meta.url));
const OUT = fileURLToPath(new URL("../src/courses/ai-generated-a1-supplements.json", import.meta.url));
const files = readdirSync(ROOT).filter((name) => name.endsWith(".md")).sort();
const SECTION_MAP = {
  "a1-u01-l01": "a1-u01-l01-s",
  "a1-u01-l02": "a1-u01-l03-s",
  "a1-u01-l03": "a1-u01-l04-s",
  "a1-u01-l04": "a1-u02-l01-s",
  "a1-u02-l01": "a1-u02-l03-s",
  "a1-u02-l02": "a1-u02-l03-s",
  "a1-u02-l03": "a1-u04-l03-s",
  "a1-u02-l04": "a1-u02-l04-s",
  "a1-u03-l01": "a1-u03-l01-s",
  "a1-u03-l02": "a1-u03-l03-s",
  "a1-u03-l03": "a1-u03-l02-s",
  "a1-u03-l04": "a1-u03-l04-s",
  "a1-u04-l01": "a1-u04-l01-s",
  "a1-u04-l02": "a1-u04-l04-s",
  "a1-u04-l03": "a1-u04-l04-s",
  "a1-u04-l04": "a1-u04-l04-s",
};
const clean = (value) => value.trim().replace(/\r/g, "");
const classify = (heading) => {
  const h = heading.toLowerCase().replace(/^\d+[.)]\s*/, "");
  if (/learning objectives|^objectives$|^objectives\b/.test(h)) return "objectives";
  if (/learning slides|^slides$/.test(h)) return "slides";
  if (/grammar/.test(h)) return "grammar";
  if (/vocabulary|^vocab/.test(h)) return "vocabulary";
  if (/functional expressions|expressions/.test(h)) return "expressions";
  if (/dialogues|dialogue|conversation/.test(h)) return "dialogues";
  if (/writing/.test(h)) return "writing";
  if (/speaking/.test(h)) return "speaking";
  if (/practice|assessment|exercise|completion checklist|completion status/.test(h)) return "assessment";
  if (/ai tutor context|ai context/.test(h)) return "aiContext";
  return null;
};

function parse(file) {
  const source = readFileSync(join(ROOT, file), "utf8");
  const lines = source.split(/\n/);
  const titleLine = lines.find((line) => /^##\s+Unit\s+\d+/.test(line)) ?? "";
  const id = file.match(/^(a1-u\d{2}-l\d{2})/i)?.[1] ?? source.match(/(?:Lesson ID:|\*\*IDs?:\*\*)\s*`?(a1-u\d{2}-l\d{2})`?/i)?.[1];
  if (!id) throw new Error(`${file}: lesson ID not found`);
  if (!SECTION_MAP[id]) throw new Error(`${file}: no section mapping for ${id}`);
  const title = titleLine.replace(/^##\s+/, "").trim();
  const result = { id, sectionId: SECTION_MAP[id], title, sourceFile: file, provenance: "AI-assisted; generated with ChatGPT; editorial and linguistic review pending", objectives: [], slides: [], grammar: [], vocabulary: [], expressions: [], dialogues: [], writing: [], speaking: [], assessment: [], aiContext: [] };
  let category = null;
  let active = null;
  let headingLevel = 0;
  const flush = () => {
    if (!active) return;
    const body = clean(active.lines.join("\n"));
    if (body) {
      const item = { title: active.title, body };
      if (active.category === "objectives") result.objectives.push(item);
      else if (active.category && result[active.category]) result[active.category].push(item);
    }
    active = null;
  };
  for (const line of lines) {
    const match = line.match(/^(#{2,4})\s+(.+)$/);
    if (!match) { if (active) active.lines.push(line); continue; }
    const level = match[1].length;
    const heading = clean(match[2]);
    flush();
    const detected = category && level > headingLevel ? null : classify(heading);
    if (detected) {
      category = detected;
      headingLevel = level;
      if (detected !== "slides") active = { category: detected, title: heading, lines: [] };
      continue;
    }
    const isSlide = /^(?:slide\s*\d+|\d+\.)/i.test(heading);
    if (isSlide && (category === "slides" || /slide\s*\d+/i.test(heading))) {
      active = { category: "slides", title: heading, lines: [] };
      continue;
    }
    if (category) {
      active = { category, title: heading, lines: [] };
    } else {
      category = null;
      headingLevel = 0;
    }
  }
  flush();
  if (!result.slides.length) throw new Error(`${file}: no learning slides found`);
  return result;
}

const lessons = files.map(parse);
const ids = new Set();
for (const lesson of lessons) {
  if (ids.has(lesson.id)) throw new Error(`Duplicate lesson ID: ${lesson.id}`);
  ids.add(lesson.id);
}
const output = JSON.stringify({ schemaVersion: 1, sourceLanguage: "en", targetLanguage: "fr", level: "A1", lessons }, null, 2) + "\n";
if (process.argv.includes("--check")) {
  let existing = "";
  try { existing = readFileSync(OUT, "utf8"); } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (existing !== output) {
    console.error("AI-generated A1 supplements are out of date. Run node scripts/build-ai-a1-supplements.mjs.");
    process.exit(1);
  }
} else {
  writeFileSync(OUT, output);
  console.log(`Generated ${lessons.length} AI-assisted lessons from ${files.length} Markdown files.`);
}
