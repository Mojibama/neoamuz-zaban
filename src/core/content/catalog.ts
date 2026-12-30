/**
 * Turns raw content files into a checked catalog. A bad file never crashes the app: it is left
 * out and reported as an issue.
 */
import { CEFR, type Cefr } from "../levels.ts";
import { schemas, type Concept, type Exercise, type LanguageFile, type LearningPath, type Lesson, type Realization, type Structure, type VocabularyItem } from "./schema.ts";

export type Issue = { severity: "error" | "warning"; file: string; message: string };

export type LanguageKnowledge = {
  structures: Map<string, Structure>;
  realizations: Map<string, Realization>;
  vocabulary: Map<string, VocabularyItem>;
};

export type Catalog = {
  concepts: Map<string, Concept>;
  languages: Map<string, LanguageKnowledge>;
  paths: Map<string, LearningPath>;
  lessons: Map<string, Lesson>;
  /** Lessons with at least one error; they are never shown to learners. */
  broken: Set<string>;
  brokenPaths: Set<string>;
  issues: Issue[];
};

export function lessonExercises(lesson: Lesson): Exercise[] {
  return lesson.stages.flatMap((s) => s.exercises);
}

export function buildCatalog(files: Record<string, unknown>): Catalog {
  const issues: Issue[] = [];
  const catalog: Catalog = { concepts: new Map(), languages: new Map(), paths: new Map(), lessons: new Map(), broken: new Set(), brokenPaths: new Set(), issues };
  const origin = new Map<string, string>();
  const error = (file: string, message: string) => issues.push({ severity: "error", file, message });
  const warn = (file: string, message: string) => issues.push({ severity: "warning", file, message });

  function unique<T>(map: Map<string, T>, key: string, value: T, file: string, what: string) {
    if (map.has(key)) return error(file, `duplicate ${what} id "${key}"`);
    map.set(key, value);
    origin.set(`${what}:${key}`, file);
  }
  const fileOf = (what: string, key: string) => origin.get(`${what}:${key}`) ?? "";

  // 1. Shape of every file.
  for (const [file, data] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
    const kind = (data as { kind?: string } | null)?.kind;
    if (!kind || !(kind in schemas)) {
      error(file, `missing or unknown "kind" (expected ${Object.keys(schemas).join(", ")})`);
      continue;
    }
    const parsed = schemas[kind as keyof typeof schemas].safeParse(data);
    if (!parsed.success) {
      for (const i of parsed.error.issues.slice(0, 8)) error(file, `${i.path.join(".") || "(file)"}: ${i.message}`);
      continue;
    }
    const value = parsed.data;
    if (value.kind === "concept") unique(catalog.concepts, value.id, value, file, "concept");
    else if (value.kind === "path") unique(catalog.paths, value.id, value, file, "path");
    else if (value.kind === "lesson") unique(catalog.lessons, value.id, value, file, "lesson");
    else addLanguage(value, file);
  }

  function addLanguage(data: LanguageFile, file: string) {
    let known = catalog.languages.get(data.language);
    if (!known) catalog.languages.set(data.language, (known = { structures: new Map(), realizations: new Map(), vocabulary: new Map() }));
    const prefix = data.language;
    const add = <T extends { id: string }>(map: Map<string, T>, items: T[], what: string) => {
      for (const item of items) {
        if (map.has(item.id)) error(file, `duplicate ${what} id "${item.id}"`);
        else {
          map.set(item.id, item);
          origin.set(`${prefix} ${what}:${item.id}`, file);
        }
      }
    };
    add(known.structures, data.structures, "structure");
    add(known.realizations, data.realizations, "realization");
    add(known.vocabulary, data.vocabulary, "vocabulary");
  }

  // 2. References between concepts and language files.
  for (const concept of catalog.concepts.values()) {
    for (const ref of [...concept.related, ...concept.prerequisites])
      if (!catalog.concepts.has(ref)) error(fileOf("concept", concept.id), `unknown concept "${ref}"`);
  }
  for (const [code, known] of catalog.languages) {
    const seen = new Map<string, string>();
    for (const r of known.realizations.values()) {
      const file = fileOf(`${code} realization`, r.id);
      if (!catalog.concepts.has(r.concept)) error(file, `realization "${r.id}" uses unknown concept "${r.concept}"`);
      for (const s of r.structures) if (!known.structures.has(s)) error(file, `realization "${r.id}" uses unknown structure "${s}"`);
      for (const e of r.examples) {
        const other = seen.get(e.text.toLowerCase());
        if (other) warn(file, `the example "${e.text}" also appears in "${other}"`);
        seen.set(e.text.toLowerCase(), r.id);
      }
    }
    for (const v of known.vocabulary.values())
      if (v.concept && !catalog.concepts.has(v.concept)) error(fileOf(`${code} vocabulary`, v.id), `word "${v.id}" uses unknown concept "${v.concept}"`);
  }

  // 3. Paths.
  for (const path of catalog.paths.values()) {
    const before = issues.length;
    const file = fileOf("path", path.id);
    if (path.source === path.target) error(file, "source and target languages must differ");
    if (path.status === "active" && findPath(catalog, path.source, path.target) !== path)
      error(file, `a second active path for ${path.source} to ${path.target}`);
    // The retired legacy compatibility source is only defined for English to French.
    if (path.contentSource === "legacy" && (path.source !== "en" || path.target !== "fr")) error(file, `there is no original course for ${path.source} to ${path.target}`);
    const listed = new Set<string>();
    const unitIds = new Set<string>();
    for (const unit of path.units) {
      if (unitIds.has(unit.id)) error(file, `duplicate unit id "${unit.id}"`);
      unitIds.add(unit.id);
      if (!path.levels.some((l) => l.level === unit.level)) error(file, `unit "${unit.id}" uses level ${unit.level}, which the path does not list`);
      for (const id of unit.lessons) {
        const lesson = catalog.lessons.get(id);
        if (!lesson) error(file, `unit "${unit.id}" lists unknown lesson "${id}"`);
        else if (lesson.path !== path.id) error(file, `lesson "${id}" belongs to path "${lesson.path}"`);
        if (listed.has(id)) error(file, `lesson "${id}" is listed twice`);
        listed.add(id);
      }
    }
    // Errors that make the whole direction unusable; a bad unit entry only loses that lesson.
    if (issues.slice(before).some((i) => i.message.startsWith("source and target") || i.message.startsWith("a second active") || i.message.startsWith("there is no original")))
      catalog.brokenPaths.add(path.id);
  }

  // 4. Lessons: references and missing content.
  const exerciseIds = new Map<string, string>();
  const claim = (id: string, file: string) => {
    if (exerciseIds.has(id)) error(file, `duplicate exercise id "${id}" (also in ${exerciseIds.get(id)})`);
    exerciseIds.set(id, file);
  };
  const checkExercise = (e: Exercise, file: string) => {
    claim(e.id, file);
    if ("choices" in e) {
      if (e.answer >= e.choices.length) error(file, `exercise "${e.id}": answer ${e.answer} is outside the choices`);
      if (new Set(e.choices).size !== e.choices.length) error(file, `exercise "${e.id}": repeated choice`);
      if (e.choiceFeedback && e.choiceFeedback.length !== e.choices.length) error(file, `exercise "${e.id}": choiceFeedback needs one entry per choice`);
    }
    if (e.type === "matching")
      for (const side of [0, 1] as const) if (new Set(e.pairs.map((p) => p[side])).size !== e.pairs.length) error(file, `exercise "${e.id}": repeated value in pairs`);
  };

  for (const lesson of catalog.lessons.values()) {
    const file = fileOf("lesson", lesson.id);
    const before = issues.filter((i) => i.severity === "error").length;
    const path = catalog.paths.get(lesson.path);
    if (!path) error(file, `unknown path "${lesson.path}"`);
    else {
      if (!path.levels.some((l) => l.level === lesson.level)) error(file, `level ${lesson.level} is not listed by the path`);
      const unit = path.units.find((u) => u.lessons.includes(lesson.id));
      if (!unit) warn(file, "lesson is not listed in any unit, so it will not appear on the roadmap");
      else if (unit.level !== lesson.level) error(file, `level ${lesson.level} differs from its unit "${unit.id}" (${unit.level})`);
    }
    for (const id of lesson.concepts) {
      const concept = catalog.concepts.get(id);
      if (!concept) {
        error(file, `unknown concept "${id}"`);
        continue;
      }
      if (CEFR.indexOf(concept.level) > CEFR.indexOf(lesson.level)) warn(file, `concept "${id}" is suggested for ${concept.level}, above this ${lesson.level} lesson`);
      if (!path) continue;
      if (!concept.title[path.source] || !concept.objective[path.source]) error(file, `concept "${id}" has no ${path.source} title or objective`);
      for (const code of [path.source, path.target]) {
        const found = [...(catalog.languages.get(code)?.realizations.values() ?? [])].some((r) => r.concept === id);
        if (!found) error(file, `concept "${id}" has no realization in "${code}"`);
      }
    }
    for (const id of lesson.vocabulary) {
      const word = path ? catalog.languages.get(path.target)?.vocabulary.get(id) : undefined;
      if (!word) error(file, `unknown vocabulary id "${id}" in the target language`);
      else if (path && !word.meanings[path.source]) error(file, `word "${id}" has no ${path.source} meaning`);
    }
    for (const id of lesson.prerequisites)
      if (catalog.lessons.get(id)?.path !== lesson.path) error(file, `prerequisite "${id}" is not a lesson of this path`);

    const stageIds = new Set<string>();
    const contents = new Set<string>();
    for (const stage of lesson.stages) {
      if (stageIds.has(stage.id)) error(file, `duplicate stage id "${stage.id}"`);
      stageIds.add(stage.id);
      if (!stage.blocks.length && !stage.exercises.length) error(file, `stage "${stage.id}" is empty`);
      for (const block of stage.blocks) {
        if (block.type !== "realization" || !path) continue;
        const code = block.language === "source" ? path.source : path.target;
        const known = catalog.languages.get(code);
        const list = [...(known?.realizations.values() ?? [])].filter((r) => r.concept === block.concept && (!block.realization || r.id === block.realization));
        if (!list.length) error(file, `stage "${stage.id}": no "${code}" realization for "${block.concept}"`);
        for (const r of list) {
          for (const e of r.examples) if (code !== path.source && !e.translations[path.source]) error(file, `example "${e.id}" has no ${path.source} translation`);
          for (const u of r.usage) if (!u.context[path.source]) error(file, `usage note of "${r.id}" is missing in ${path.source}`);
          for (const x of r.exceptions) if (!x[path.source]) error(file, `exception of "${r.id}" is missing in ${path.source}`);
          for (const s of r.structures) if (!known?.structures.get(s)?.name[path.source]) error(file, `structure "${s}" has no ${path.source} name`);
        }
      }
      for (const exercise of stage.exercises) {
        checkExercise(exercise, file);
        if (!lesson.concepts.includes(exercise.concept)) error(file, `exercise "${exercise.id}" uses a concept the lesson does not list`);
        const { id: _, ...rest } = exercise;
        const key = JSON.stringify(rest);
        if (contents.has(key)) warn(file, `exercise "${exercise.id}" repeats another exercise`);
        contents.add(key);
      }
    }
    if (issues.filter((i) => i.severity === "error").length > before) catalog.broken.add(lesson.id);
  }
  for (const path of catalog.paths.values())
    for (const test of path.assessments) for (const e of test.exercises) checkExercise(e, fileOf("path", path.id));

  // 5. Prerequisite loops.
  for (const [what, map] of [["concept", catalog.concepts], ["lesson", catalog.lessons]] as const) {
    const state = new Map<string, 1 | 2>();
    const visit = (id: string): boolean => {
      if (state.get(id) === 2) return false;
      if (state.get(id) === 1) return true;
      state.set(id, 1);
      const loop = (map.get(id)?.prerequisites ?? []).some(visit);
      state.set(id, 2);
      return loop;
    };
    for (const id of map.keys()) if (visit(id)) error(fileOf(what, id), `prerequisites of ${what} "${id}" form a loop`);
  }
  return catalog;
}

/** Lessons a learner can open, in teaching order, optionally including drafts for preview. */
export function pathLessons(catalog: Catalog, pathId: string, drafts = false): Lesson[] {
  const path = catalog.paths.get(pathId);
  if (!path) return [];
  return path.units
    .flatMap((u) => u.lessons)
    .map((id) => catalog.lessons.get(id))
    .filter((l): l is Lesson => Boolean(l) && l!.path === pathId && !catalog.broken.has(l!.id) && (drafts || l!.status === "published"));
}

export function isPathAvailable(catalog: Catalog, pathId: string) {
  const path = catalog.paths.get(pathId);
  if (!path || path.status !== "active" || catalog.brokenPaths.has(pathId)) return false;
  return path.contentSource === "legacy" || path.bundledCourse || pathLessons(catalog, pathId).length > 0;
}

/** By the languages written in the path file. Demonstrations are never returned. */
export function findPath(catalog: Catalog, source: string, target: string) {
  const found = [...catalog.paths.values()].filter((p) => p.source === source && p.target === target && p.status !== "demo");
  return found.find((p) => p.status === "active") ?? found[0];
}

export type VocabEntry = {
  id: string;
  source: string;
  target: string;
  expression: string;
  meaning: string;
  level: Cefr;
  pronunciation?: string;
  ipa?: string;
  partOfSpeech?: string;
  gender?: string;
  example?: string;
  exampleTranslation?: string;
  concept?: string;
  notes?: string;
  extra?: Record<string, string>;
};

/** A word of the target language as seen from one direction. */
export function vocabEntries(catalog: Catalog, path: LearningPath, ids: string[]): VocabEntry[] {
  const words = catalog.languages.get(path.target)?.vocabulary;
  return ids.flatMap((id) => {
    const w = words?.get(id);
    const meaning = w?.meanings[path.source];
    if (!w || !meaning) return [];
    return [{
      id: w.id, source: path.source, target: path.target, expression: w.expression, meaning, level: w.level,
      pronunciation: w.pronunciation, ipa: w.ipa, partOfSpeech: w.partOfSpeech, gender: w.gender,
      example: w.example?.text, exampleTranslation: w.example?.translations[path.source],
      concept: w.concept, notes: w.notes?.[path.source], extra: w.extra,
    }];
  });
}
