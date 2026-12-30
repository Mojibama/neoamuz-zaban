import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  STORAGE_KEY,
  SCHEMA_VERSION,
  defaultState,
  emptyCourse,
  emptyPath,
  guardStorage,
  migrate,
  type ConversationRecord,
  type CourseRecord,
  type LeitnerCard,
  type Pair,
  type PathProgress,
  type Profile,
  type Stored,
} from "@/core/progress/model";
import { catalog } from "@/core/content";

export type { CourseRecord, LeitnerCard, PathProgress } from "@/core/progress/model";

type NewCard = Pick<LeitnerCard, "target" | "base"> &
  Partial<Pick<LeitnerCard, "example" | "exampleTranslation" | "pronunciation" | "vocabId" | "concept" | "level">>;

/** Every action writes into the active path only. */
type ProgressState = Stored & {
  setPath: (pathId: string) => void;
  setProfile: (patch: Partial<Profile>) => void;
  finishStep: (id: string, percent: number) => void;
  openLesson: (id: string) => void;
  finishLesson: (id: string, score: number, completed: boolean, pathId?: string) => void;
  recordExercise: (id: string, lesson: string, concept: string, correct: boolean, pathId?: string) => void;
  recordConversation: (lesson: string, activity: string, pathId?: string) => void;
  saveScore: (id: string, percent: number) => void;
  markQuestion: (key: string, correct: boolean) => void;
  recordAnswer: (verbId: string, key: string, correct: boolean) => void;
  togglePhrase: (id: string) => void;
  completeTalk: (id: string) => void;
  finishRound: () => void;
  addLeitnerCard: (card: NewCard, pathId?: string) => void;
  updateLeitnerCard: (id: string, patch: Partial<Pick<LeitnerCard, "target" | "base" | "example">>) => void;
  removeLeitnerCard: (id: string, pathId?: string) => void;
  reviewLeitnerCard: (id: string, known: boolean, pathId?: string) => void;
  visitSection: (sectionId: string) => void;
  /** A completed activity stays completed when it is opened again. */
  setActivity: (key: string, status: "in_progress" | "completed") => void;
  answerExercise: (id: string, correct: boolean) => void;
  /** Clears the active path. Other paths are kept. */
  reset: () => void;
};

export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  const date = new Date(y!, m! - 1, d);
  date.setDate(date.getDate() + n);
  return localDay(date);
}

/** Classic Leitner intervals (days until next review when promoted). */
const BOX_INTERVALS = [0, 1, 3, 7, 14, 30]; // index = box

/** Cards are due when their day, written as YYYY-M-D, has come. */
export const isDue = (day: string) => {
  const value = (d: string) => d.split("-").reduce((sum, part) => sum * 100 + Number(part), 0);
  return value(day) <= value(localDay());
};

function touch(p: PathProgress): Partial<PathProgress> {
  const today = localDay();
  if (p.lastDay === today) return {};
  return { lastDay: today, streak: p.lastDay === addDays(today, -1) ? p.streak + 1 : 1 };
}

const newId = () => `l-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** A path that has been removed from the content keeps the languages stored with its records. */
function pairOf(state: Stored, pathId: string): Pair {
  return catalog.paths.get(pathId) ?? state.paths[pathId] ?? { source: "", target: "" };
}

function inCourse(state: Stored, change: (c: CourseRecord) => Partial<CourseRecord>) {
  return inPath(state, (p) => {
    const course = { ...emptyCourse(), ...p.course };
    return { course: { ...course, ...change(course) }, ...touch(p) };
  });
}

function inPath(state: Stored, change: (p: PathProgress) => Partial<PathProgress>, pathId = state.activePathId) {
  const current = state.paths[pathId] ?? emptyPath(pathId, pairOf(state, pathId));
  return { paths: { ...state.paths, [pathId]: { ...current, ...change(current) } } };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...defaultState(),
      setPath: (activePathId) => set({ activePathId }),
      setProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),
      finishStep: (id, percent) =>
        set((s) => inPath(s, (p) => ({ pathDone: { ...p.pathDone, [id]: Math.max(percent, p.pathDone[id] ?? 0) }, ...touch(p) }))),
      openLesson: (id) => set((s) => inPath(s, () => ({ lastLesson: id }))),
      finishLesson: (id, score, completed, pathId) =>
        set((s) =>
          inPath(s, (p) => {
            const before = p.lessons[id];
            return {
              lessons: { ...p.lessons, [id]: { completed: completed || Boolean(before?.completed), score: Math.max(score, before?.score ?? 0), updated: localDay() } },
              ...touch(p),
            };
          }, pathId),
        ),
      recordExercise: (id, lesson, concept, correct, pathId) =>
        set((s) =>
          inPath(s, (p) => {
            const before = p.exercises[id] ?? { lesson, concept, right: 0, wrong: 0, lastCorrect: false };
            return {
              exercises: { ...p.exercises, [id]: { lesson, concept, right: before.right + (correct ? 1 : 0), wrong: before.wrong + (correct ? 0 : 1), lastCorrect: correct } },
              ...touch(p),
            };
          }, pathId),
        ),
      recordConversation: (lesson, activity, pathId) =>
        set((s) => inPath(s, (p) => ({ conversations: [...p.conversations, { lesson, activity, at: localDay() } as ConversationRecord].slice(-100), ...touch(p) }), pathId)),
      saveScore: (id, percent) =>
        set((s) => inPath(s, (p) => ({ quizScores: { ...p.quizScores, [id]: Math.max(percent, p.quizScores[id] ?? 0) }, ...touch(p) }))),
      markQuestion: (key, correct) =>
        set((s) => inPath(s, (p) => ({ wrong: correct ? p.wrong.filter((k) => k !== key) : [...new Set([...p.wrong, key])] }))),
      recordAnswer: (verbId, key, correct) =>
        set((s) =>
          inPath(s, (p) => {
            const level = p.mastery[verbId] ?? 0;
            const misses = new Set(p.misses);
            if (correct) misses.delete(key);
            else misses.add(key);
            return { mastery: { ...p.mastery, [verbId]: correct ? Math.min(3, level + 1) : Math.max(0, level - 1) }, misses: [...misses], ...touch(p) };
          }),
        ),
      togglePhrase: (id) =>
        set((s) =>
          inPath(s, (p) => {
            const known = !p.knownPhrases[id];
            return { knownPhrases: { ...p.knownPhrases, [id]: known }, ...(known ? touch(p) : {}) };
          }),
        ),
      completeTalk: (id) => set((s) => inPath(s, (p) => ({ doneTalks: { ...p.doneTalks, [id]: true }, ...touch(p) }))),
      finishRound: () => set((s) => inPath(s, (p) => ({ rounds: p.rounds + 1, ...touch(p) }))),
      addLeitnerCard: (card, pathId) =>
        set((s) =>
          inPath(s, (p) => {
            const today = localDay();
            const entry: LeitnerCard = {
              ...card,
              id: newId(),
              pathId: p.pathId,
              source: p.source,
              targetLanguage: p.target,
              target: card.target.trim(),
              base: card.base.trim(),
              example: card.example?.trim() || undefined,
              box: 1,
              nextReview: today,
              created: today,
            };
            return { leitnerCards: [...p.leitnerCards, entry], ...touch(p) };
          }, pathId),
        ),
      updateLeitnerCard: (id, patch) =>
        set((s) =>
          inPath(s, (p) => ({
            leitnerCards: p.leitnerCards.map((c) =>
              c.id === id
                ? { ...c, target: patch.target?.trim() ?? c.target, base: patch.base?.trim() ?? c.base, example: patch.example !== undefined ? patch.example.trim() || undefined : c.example }
                : c,
            ),
          })),
        ),
      removeLeitnerCard: (id, pathId) => set((s) => inPath(s, (p) => ({ leitnerCards: p.leitnerCards.filter((c) => c.id !== id) }), pathId)),
      reviewLeitnerCard: (id, known, pathId) =>
        set((s) =>
          inPath(
            s,
            (p) => {
              const today = localDay();
              return {
                leitnerCards: p.leitnerCards.map((c) => {
                  if (c.id !== id) return c;
                  const box = known ? Math.min(5, c.box + 1) : 1;
                  return { ...c, box, nextReview: known ? addDays(today, BOX_INTERVALS[box] ?? 30) : today };
                }),
                ...touch(p),
              };
            },
            pathId,
          ),
        ),
      visitSection: (sectionId) =>
        set((s) => inPath(s, (p) => ({ course: { ...emptyCourse(), ...p.course, started: true, lastSection: sectionId } }))),
      setActivity: (key, status) =>
        set((s) =>
          inCourse(s, (c) => {
            const before = c.activities[key]?.status;
            const next = before === "completed" ? before : status;
            const at = new Date().toISOString();
            return {
              activities: { ...c.activities, [key]: { status: next, updated: at } },
              history: before === next ? c.history : [...c.history, { at, what: key, status: next }].slice(-200),
            };
          }),
        ),
      answerExercise: (id, correct) => set((s) => inCourse(s, (c) => ({ answers: { ...c.answers, [id]: { correct, at: new Date().toISOString() } } }))),
      reset: () => set((s) => ({ paths: { ...s.paths, [s.activePathId]: emptyPath(s.activePathId, pairOf(s, s.activePathId)) } })),
    }),
    { name: STORAGE_KEY, skipHydration: true, version: SCHEMA_VERSION, migrate: (stored, version) => migrate(stored, version) as ProgressState },
  ),
);

const empty = new Map<string, PathProgress>();
function emptyCached(pathId: string) {
  if (!empty.has(pathId)) empty.set(pathId, emptyPath(pathId, catalog.paths.get(pathId) ?? { source: "", target: "" }));
  return empty.get(pathId)!;
}
export const activeProgress = (s: Stored) => s.paths[s.activePathId] ?? emptyCached(s.activePathId);

/** Read something from the active path's records. */
export function useLearner<T>(select: (p: PathProgress) => T): T {
  return useProgress((s) => select(activeProgress(s)));
}

let started = false;
/** Reads storage once, and reports true only after the saved data is in the store. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const unsubscribe = useProgress.persist.onFinishHydration(() => setHydrated(true));
    if (useProgress.persist.hasHydrated()) setHydrated(true);
    else if (!started) {
      started = true;
      const issue = guardStorage(window.localStorage);
      void Promise.resolve(useProgress.persist.rehydrate()).then(() => {
        if (issue) useProgress.setState({ migrationIssue: issue });
      });
    }
    return unsubscribe;
  }, []);
  return hydrated;
}
