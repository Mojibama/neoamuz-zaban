// Converts the authored A1 document into the course file the app reads. The document is the
// authority: text is copied, never rewritten. Run `node scripts/build-a1.mjs` after editing it;
// `--check` fails when the generated file is out of date.
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = new URL("../content/source/Frenchie_A1_Original_Content_for_Claude.md", import.meta.url);
const OUT = new URL("../src/courses/en-fr-a1.json", import.meta.url);

// Presentation only (not part of the authored text): how the roadmap groups the units.
const CLUSTERS = [
  { id: "people", title: "People and identity", units: ["a1-u01", "a1-u02", "a1-u03"] },
  { id: "daily", title: "Daily life and tastes", units: ["a1-u04", "a1-u05", "a1-u06"] },
  { id: "places", title: "Home, town and shopping", units: ["a1-u07", "a1-u08", "a1-u09"] },
  { id: "plans", title: "Needs, weather and plans", units: ["a1-u10", "a1-u11", "a1-u12"] },
];

const unbold = (s) => s.replace(/\*\*/g, "").trim();
const playStrings = [];

// Only these bold lines start a block; a paragraph may also begin with a bold French word.
const LABEL = /^\*\*(Can-do goals|Core language(?: review)?|Meaning and use|(?:Mini-dialogue|Integrated dialogue) \[PLAY ALL\]|Practice(?: — integrated tasks)?|Answer key|Suggested answers|Independent(?: final)? task|Completion criteria|Unit review):?\*\*:?\s*(.*)$/;

/** The paragraphs or list under "**Label**" up to the next label or heading. */
function blocks(body) {
  const out = new Map();
  let current = null;
  for (const line of body.split("\n")) {
    const head = line.match(LABEL);
    if (head) {
      current = head[1];
      out.set(current, head[2] ? [head[2]] : []);
    } else if (/^(#|---)/.test(line)) current = null;
    else if (current && line.trim()) out.get(current).push(line.trim());
  }
  return out;
}

const bullets = (lines = []) => lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim());

function phrase(line, id) {
  const text = line.replace("**[PLAY]**", "").trim();
  playStrings.push(text);
  const at = text.indexOf(" — ");
  return at < 0 ? { id, target: text } : { id, target: text.slice(0, at).trim(), source: text.slice(at + 3).trim() };
}

/** "1. a 2. b 3. c" → ["a", "b", "c"] */
function numbered(text) {
  const parts = text.split(/(?:^|\s)([1-9])\.\s+(?=\S)/);
  const out = [];
  for (let i = 1; i < parts.length; i += 2) if (Number(parts[i]) === out.length + 1) out.push(parts[i + 1].trim());
    else out[out.length - 1] += ` ${parts[i]}. ${parts[i + 1].trim()}`;
  return out;
}

const bare = (s) => s.replace(/`/g, "").toLowerCase().replace(/[’]/g, "'").replace(/[.!?,;:…]/g, "").replace(/\s+/g, " ").trim();

function exercise(id, prompt, answer) {
  const base = { id, prompt: prompt.trim(), answer: answer.replace(/`/g, "").trim() };
  // Two quoted options separated by a slash or "or" make a real choice question.
  const pair = prompt.match(/`([^`]+)`\s*(?:\/|or)\s*`([^`]+)`/);
  if (pair) {
    const choices = [pair[1], pair[2]];
    const hit = choices.filter((c) => bare(c) === bare(answer) || bare(answer).startsWith(`${bare(c)} `));
    if (hit.length === 1) return { ...base, type: "choice", choices, correct: choices.indexOf(hit[0]) };
  }
  if (/^example:/i.test(answer)) return { ...base, type: "open" };
  return { ...base, type: "typed" };
}

export function buildCourse(markdown) {
  playStrings.length = 0;
  const curriculumMatch = markdown.match(/^## Unit curriculum map \(Units 1–5\)\s*\n\s*The following structured map is part of the canonical authored course content\. The build script overlays it onto the generated unit records\.\s*\n\s*```json\s*\n([\s\S]*?)\n```/m);
  const curriculumMap = curriculumMatch ? JSON.parse(curriculumMatch[1]) : {};
  const units = [];
  const unitParts = markdown.split(/^# Unit (\d+) — (.+)$/m);
  for (let u = 1; u < unitParts.length; u += 3) {
    const number = Number(unitParts[u]);
    const body = unitParts[u + 2].split(/^# /m)[0];
    const unitId = body.match(/\*\*Unit ID:\*\* `([^`]+)`/)[1];
    const unit = { id: unitId, number, title: unitParts[u + 1].trim(), outcome: unbold(body.match(/\*\*Communicative outcome:\*\*(.+)/)[1]), review: "", sections: [] };
    const lessonParts = body.split(/^## Lesson (\d+) — (.+)$/m);
    for (let l = 1; l < lessonParts.length; l += 3) {
      const text = lessonParts[l + 2];
      const id = text.match(/\*\*ID:\*\* `([^`]+)`/)[1];
      const b = blocks(text);
      const one = (name) => (b.get(name) ?? []).join("\n").trim();
      const core = b.get("Core language") ?? b.get("Core language review") ?? [];
      const dialogue = [];
      for (const [label, lines] of b) {
        if (!/dialogue/i.test(label)) continue;
        for (const line of bullets(lines)) {
          const at = line.indexOf(":");
          dialogue.push({ id: `${id}-d${dialogue.length + 1}`, speaker: line.slice(0, at).trim(), text: line.slice(at + 1).trim() });
        }
      }
      const questions = (b.get("Practice") ?? b.get("Practice — integrated tasks") ?? []).join("\n").match(/^\d\. .+$/gm) ?? [];
      const answers = b.has("Answer key")
        ? numbered(one("Answer key"))
        : bullets(b.get("Suggested answers")).map((a) => a.replace(/`/g, ""));
      const exercises = questions.map((q, i) => {
        const prompt = q.replace(/^\d\.\s*/, "").trim();
        const answer = answers[i];
        if (answer === undefined) throw new Error(`${id}: no answer for practice item ${i + 1}`);
        const made = b.has("Answer key") ? exercise(`${id}-e${i + 1}`, prompt, answer) : { id: `${id}-e${i + 1}`, prompt, answer, type: "open" };
        return made;
      });
      if (b.has("Unit review")) unit.review = one("Unit review");
      unit.sections.push({
        // One section per authored lesson today; the list allows more later.
        id: `${id}-s`,
        lessons: [id],
        number: Number(lessonParts[l]),
        title: lessonParts[l + 1].trim(),
        goals: bullets(b.get("Can-do goals")),
        phrases: bullets(core).map((line, i) => phrase(line, `${id}-p${i + 1}`)),
        note: one("Meaning and use"),
        dialogue,
        exercises,
        task: one("Independent task") || one("Independent final task"),
        criteria: b.has("Completion criteria") ? (bullets(b.get("Completion criteria")).length ? bullets(b.get("Completion criteria")) : [one("Completion criteria")]) : [],
      });
    }
    units.push(unit);
  }
  for (const unit of units) {
    const authored = curriculumMap[unit.id];
    if (authored) {
      unit.title = authored.title;
      unit.outcome = authored.outcome;
      unit.review = authored.review;
      unit.curriculum = authored.curriculum;
    }
  }
  const expansion = JSON.parse(readFileSync(new URL("../content/source/a1-expansion.json", import.meta.url), "utf8"));
  for (const unit of units) for (const section of unit.sections) {
    const lessonId = section.lessons[0];
    if (expansion.readings[lessonId]) section.reading = expansion.readings[lessonId];
  }
  units.push(...expansion.newUnits);
  const lessonLanguage = JSON.parse(readFileSync(new URL("../content/source/a1-lesson-language.json", import.meta.url), "utf8"));
  for (const unit of units) for (const section of unit.sections) {
    const authored = lessonLanguage.units?.[unit.id]?.sections?.[section.id];
    if (authored) section.newWords = authored;
  }
  for (const unit of units) if (unit.curriculum) {
    unit.curriculum.newWords = {
      basic: unit.sections.flatMap((section) => section.newWords?.basic ?? []),
      advanced: unit.sections.flatMap((section) => section.newWords?.advanced ?? []),
    };
  }
  const allNewWords = units.flatMap((unit) => unit.sections.flatMap((section) => [
    ...(section.newWords?.basic ?? []),
    ...(section.newWords?.advanced ?? []),
  ]));
  if (allNewWords.length > lessonLanguage.wordLimit) {
    throw new Error(`A1 New Words exceed the ${lessonLanguage.wordLimit}-word limit (${allNewWords.length}).`);
  }
  const normalizedWords = allNewWords.map((word) => word.fr.toLocaleLowerCase()
    .replace(/^(un|une|le|la|les|l['’])\\s*/i, "").replace(/[’']/g, "'").trim());
  if (new Set(normalizedWords).size !== normalizedWords.length) {
    throw new Error("A1 New Words contain duplicate French entries.");
  }
  const supplements = JSON.parse(readFileSync(new URL("../src/courses/ai-generated-a1-supplements.json", import.meta.url), "utf8"));
  const bySection = new Map();
  for (const lesson of supplements.lessons) {
    const list = bySection.get(lesson.sectionId) ?? [];
    list.push(lesson);
    bySection.set(lesson.sectionId, list);
  }
  for (const unit of units) for (const section of unit.sections) {
    const supplemental = bySection.get(section.id);
    if (supplemental) section.supplemental = supplemental;
  }
  return {
    id: "en-fr-a1",
    pathId: "en-fr",
    level: "A1",
    source: "en",
    target: "fr",
    version: expansion.courseVersion,
    origin: { origin: "original", createdBy: "Frenchie", license: "proprietary", commercialUseAllowed: true, adaptedFrom: null, audioPurpose: "listening-and-repetition", pronunciationAssessment: "not_supported" },
    clusters: [
      ...CLUSTERS,
      { id: "work-study", title: "Work, study and services", units: ["a1-u13"] },
      { id: "health", title: "Health and basic needs", units: ["a1-u14"] },
      { id: "travel", title: "Travel and public information", units: ["a1-u15"] },
    ],
    units,
  };
}

export const plays = () => [...playStrings];

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const made = JSON.stringify(buildCourse(readFileSync(SOURCE, "utf8")), null, 1) + "\n";
  if (process.argv.includes("--check")) {
    if (readFileSync(OUT, "utf8") !== made) {
      console.error("src/courses/en-fr-a1.json is out of date: run node scripts/build-a1.mjs");
      process.exit(1);
    }
  } else writeFileSync(OUT, made);
}
