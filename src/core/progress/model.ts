/** Stored learner data, one record per learning path, plus the migration from the old flat format. */
import type { Proficiency } from "../levels.ts";

/** The old product name. Never rename it: saved progress is found by this key. */
export const STORAGE_KEY = "premiers-pas-progress";
export const BACKUP_KEY = `${STORAGE_KEY}.backup-v1`;
export const BROKEN_KEY = `${STORAGE_KEY}.unreadable`;
export const BACKUP_V2_KEY = `${STORAGE_KEY}.backup-v2`;
export const SCHEMA_VERSION = 3;
/** All progress saved before paths existed was for this one. */
export const LEGACY_PATH = "en-fr";

export type LeitnerCard = {
  id: string;
  pathId: string;
  source: string;
  targetLanguage: string;
  /** The expression being learned, in the target language. */
  target: string;
  /** Its meaning, in the source language. */
  base: string;
  example?: string;
  exampleTranslation?: string;
  pronunciation?: string;
  vocabId?: string;
  concept?: string;
  level?: string;
  box: number;
  nextReview: string;
  created: string;
};

export type LessonRecord = { completed: boolean; score: number; updated: string };
export type ExerciseRecord = { lesson: string; concept: string; right: number; wrong: number; lastCorrect: boolean };
export type ConversationRecord = { lesson: string; activity: string; at: string };

/** Progress in the active unit-and-section A1 course. */
export type CourseRecord = {
  started: boolean;
  /** Key: "<section id>/<activity>". */
  activities: Record<string, { status: "in_progress" | "completed"; updated: string }>;
  answers: Record<string, { correct: boolean; at: string }>;
  lastSection: string;
  history: { at: string; what: string; status: "in_progress" | "completed" }[];
};
export const emptyCourse = (): CourseRecord => ({ started: false, activities: {}, answers: {}, lastSection: "", history: [] });

/**
 * Old lesson or roadmap id → new section id, only for pairs checked by hand to be equivalent.
 * None has been verified (see docs/A1-CONTENT-COMPARISON.md), so nothing is transferred.
 */
export const EQUIVALENTS: Record<string, string> = {};

export type PathProgress = {
  pathId: string;
  source: string;
  target: string;
  streak: number;
  lastDay: string;
  lastLesson: string;
  /** Lessons of the content engine. */
  lessons: Record<string, LessonRecord>;
  exercises: Record<string, ExerciseRecord>;
  conversations: ConversationRecord[];
  leitnerCards: LeitnerCard[];
  /* Retired legacy-course records are retained for backward compatibility; no new content reads them. */
  mastery: Record<string, number>;
  misses: string[];
  knownPhrases: Record<string, boolean>;
  doneTalks: Record<string, boolean>;
  rounds: number;
  quizScores: Record<string, number>;
  wrong: string[];
  pathDone: Record<string, number>;
  course: CourseRecord;
};

export type Profile = {
  /** Kept per language, not per path: knowing French says nothing about German. */
  proficiency: Partial<Record<string, Proficiency>>;
  speechRate: number;
};

export type Stored = {
  activePathId: string;
  profile: Profile;
  paths: Record<string, PathProgress>;
  /** Set when old data could not be moved; the original is kept in storage. */
  migrationIssue: string;
};

export type Pair = { source: string; target: string };
export const LEGACY_PAIR: Pair = { source: "en", target: "fr" };

/** The languages are passed in from the path's metadata; an id is never taken apart. */
export function emptyPath(pathId: string, { source, target }: Pair): PathProgress {
  return {
    pathId, source, target, streak: 0, lastDay: "", lastLesson: "", lessons: {}, exercises: {}, conversations: [], leitnerCards: [],
    mastery: {}, misses: [], knownPhrases: {}, doneTalks: {}, rounds: 0, quizScores: {}, wrong: [], pathDone: {}, course: emptyCourse(),
  };
}

export const defaultState = (): Stored => ({
  activePathId: LEGACY_PATH,
  profile: { proficiency: {}, speechRate: 0.92 },
  paths: {},
  migrationIssue: "",
});

type Old = Record<string, unknown> & { leitnerCards?: unknown };
const object = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Versions 0 and 1 kept one flat record for English → French. Each field is copied into that
 * path; a field of an unexpected type is skipped and reported (the backup still has it).
 */
export function migrate(stored: unknown, version: number): Stored {
  const state = defaultState();
  // Version 2 already has paths; version 3 only adds the course record to each.
  if (version >= 2 && object(stored)) {
    const saved = { ...state, ...(stored as Partial<Stored>) };
    const paths = Object.fromEntries(
      Object.entries(saved.paths).map(([id, p]) => [id, { ...emptyPath(id, { source: p.source, target: p.target }), ...p, course: { ...emptyCourse(), ...p.course } }]),
    );
    return { ...saved, paths };
  }
  if (!object(stored)) return { ...state, migrationIssue: "Saved progress was not in a known format." };

  const old = stored as Old;
  const target = emptyPath(LEGACY_PATH, LEGACY_PAIR);
  const skipped: string[] = [];
  for (const key of Object.keys(target) as (keyof PathProgress)[]) {
    const value = old[key];
    if (value === undefined || key === "course" || key === "leitnerCards" || key === "pathId" || key === "source" || key === "target") continue;
    const sample = target[key];
    const fits = Array.isArray(sample) ? Array.isArray(value) : object(sample) ? object(value) : typeof value === typeof sample;
    if (fits) (target as Record<string, unknown>)[key] = value;
    else skipped.push(key);
  }
  if (old.leitnerCards !== undefined && !Array.isArray(old.leitnerCards)) skipped.push("leitnerCards");
  for (const [i, raw] of (Array.isArray(old.leitnerCards) ? old.leitnerCards : []).entries()) {
    const card = (object(raw) ? raw : {}) as Record<string, unknown>;
    // The first cards were stored as { fr, en }.
    const expression = String(card.target ?? card.fr ?? "");
    const meaning = String(card.base ?? card.en ?? "");
    if (!expression) {
      skipped.push(`card ${i + 1}`);
      continue;
    }
    target.leitnerCards.push({
      ...(card as object),
      id: String(card.id ?? `migrated-${i}`),
      pathId: LEGACY_PATH, source: LEGACY_PAIR.source, targetLanguage: LEGACY_PAIR.target,
      target: expression, base: meaning,
      box: Number(card.box) || 1,
      nextReview: String(card.nextReview ?? ""),
      created: String(card.created ?? ""),
    } as LeitnerCard);
  }
  state.paths[LEGACY_PATH] = target;
  if (skipped.length) state.migrationIssue = `Some saved progress could not be moved: ${skipped.join(", ")}.`;
  return state;
}

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/**
 * Runs before the store reads storage. Keeps a copy of old data before it is rewritten, and sets
 * unreadable data aside instead of letting it be overwritten.
 */
export function guardStorage(storage: Store): string {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return "";
  try {
    const saved = JSON.parse(raw) as { version?: number; state?: unknown };
    if (!object(saved) || !object(saved.state)) throw new Error("not a progress record");
    const version = saved.version ?? 0;
    const key = version < 2 ? BACKUP_KEY : BACKUP_V2_KEY;
    if (version < SCHEMA_VERSION && storage.getItem(key) === null) storage.setItem(key, raw);
    return "";
  } catch {
    storage.setItem(BROKEN_KEY, raw);
    storage.removeItem(STORAGE_KEY);
    return "Saved progress could not be read. A copy was kept on this device.";
  }
}
