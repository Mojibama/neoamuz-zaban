/**
 * The educational context: what an assistant needs to know, as data. It carries no provider's
 * format. Change CONTEXT_VERSION when a field changes meaning. See docs/AI.md.
 */
import type { AiActivity } from "./activities.ts";

export const CONTEXT_VERSION = 2;

export type AiContext = {
  source: string;
  target: string;
  sourceLevel: string;
  targetLevel: string;
  level: string;
  lessonId?: string;
  lessonTitle: string;
  objective?: string;
  task?: string;
  criteria?: string[];
  currentExercise?: string;
  /** Full authored supplemental lesson material, passed as untrusted study data. */
  studyMaterial?: string;
  concepts?: string[];
  structures?: string[];
  vocabulary?: string[];
  examples?: string[];
  commonMistakes?: string[];
  completedExercises?: string[];
  mistakes?: string[];
  /** Earlier practice of this lesson, e.g. "2026-12-01: review". */
  history?: string[];
  scenario?: string;
  instructions?: string;
  unit?: string;
  grammar?: string[];
  currentActivity?: string;
  progress?: string;
  /** What the learner asked for help with, in their own words. */
  question?: string;
};

export type EducationalContext = AiContext & { version: typeof CONTEXT_VERSION; activity: AiActivity };

export const buildContext = (context: AiContext, activity: AiActivity): EducationalContext => ({ ...context, activity, version: CONTEXT_VERSION });
