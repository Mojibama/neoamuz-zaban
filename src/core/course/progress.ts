/** What is done, what is under way and what to suggest next. Pure functions over stored records. */
import type { CourseRecord } from "../progress/model.ts";
import type { Course, Exercise, Section, Unit } from "./types.ts";

export const ACTIVITIES = ["learn", "compare", "listen", "speak", "practice", "review", "reallife", "integrated"] as const;
export type Activity = (typeof ACTIVITIES)[number];
export const ACTIVITY_NAMES: Record<Activity, string> = { learn: "Learning", compare: "Compare", listen: "Listen", speak: "Recognition", practice: "Write", review: "Review", reallife: "Real-life Use", integrated: "Integrated Practice" };
export type State = "completed" | "in_progress" | "available";

export const activityName = (section: Section, activity: Activity): string =>
  activity === "learn" && /^a1-u0[1-5]-l\d{2}-s$/.test(section.id) ? "Main Learning" : ACTIVITY_NAMES[activity];

/** Only activities the section has material for. */
export function activitiesOf(section: Section): Activity[] {
  // The redesigned A1 Units 1–5 teach each lesson as one four-stage Main Learning flow.
  // Keep the legacy Listen / Recognition / Write destinations out of these lesson pages.
  if (/^a1-u0[1-5]-l\d{2}-s$/.test(section.id)) return ["learn", "integrated"];

  const has: Record<Activity, boolean> = {
    learn: true,
    // Comparison is a slide inside Learn, never a separate activity.
    compare: false,
    listen: section.phrases.length > 0,
    speak: section.phrases.length > 0 || section.dialogue.length > 0,
    practice: section.exercises.length > 0,
    // The pilot lesson has its own short, repeatable review activity.
    review: section.id === "a1-u01-l01-s",
    // Real-life use is woven into Learn and Write, not a separate destination.
    reallife: false,
    integrated: true,
  };
  return ACTIVITIES.filter((a) => has[a]);
}

/** Optional AI-supported integration is visible in lesson navigation but never gates core completion. */
export const coreActivitiesOf = (section: Section): Activity[] =>
  activitiesOf(section).filter((activity) => activity !== "integrated");

export const activityKey = (sectionId: string, activity: Activity) => `${sectionId}/${activity}`;
export const activityState = (record: CourseRecord, sectionId: string, activity: Activity): State =>
  record.activities[activityKey(sectionId, activity)]?.status ?? "available";

export function sectionSummary(record: CourseRecord, section: Section) {
  const all = coreActivitiesOf(section);
  const done = all.filter((a) => activityState(record, section.id, a) === "completed").length;
  const touched = all.some((a) => record.activities[activityKey(section.id, a)]);
  const state: State = done === all.length ? "completed" : touched ? "in_progress" : "available";
  return { state, done, total: all.length };
}

export function unitSummary(record: CourseRecord, unit: Unit) {
  const each = unit.sections.map((s) => sectionSummary(record, s));
  const done = each.reduce((n, s) => n + s.done, 0);
  const total = each.reduce((n, s) => n + s.total, 0);
  const state: State = each.every((s) => s.state === "completed") ? "completed" : each.some((s) => s.state !== "available") ? "in_progress" : "available";
  return { state, done, total, sections: each.filter((s) => s.state === "completed").length };
}

export const allSections = (course: Course) => course.units.flatMap((u) => u.sections);
export function findSection(course: Course, id: string) {
  for (const unit of course.units) {
    const section = unit.sections.find((s) => s.id === id);
    if (section) return { unit, section };
  }
  return null;
}

export const wrongExercises = (record: CourseRecord, section: Section): Exercise[] => section.exercises.filter((e) => record.answers[e.id]?.correct === false);

export type Recommendation = { kind: "resume" | "mistakes" | "next" | "review"; sectionId?: string; activity?: Activity };
/** Another provider (a smarter one, later) only has to implement this. */
export type RecommendationProvider = (course: Course, record: CourseRecord, legacyMistakes: number) => Recommendation | null;

/** Local rules: resume, then practise mistakes, then the first section not started. */
export const localRecommendation: RecommendationProvider = (course, record, legacyMistakes) => {
  const sections = allSections(course);
  const open = Object.entries(record.activities)
    .filter(([, r]) => r.status === "in_progress")
    .sort((a, b) => b[1].updated.localeCompare(a[1].updated));
  for (const [key] of open) {
    const [sectionId, activity] = key.split("/") as [string, Activity];
    const section = sections.find((s) => s.id === sectionId);
    if (section && activitiesOf(section).includes(activity)) return { kind: "resume", sectionId, activity };
  }
  const weak = sections.find((s) => wrongExercises(record, s).length);
  if (weak) return { kind: "mistakes", sectionId: weak.id, activity: "practice" };
  if (legacyMistakes > 0) return { kind: "review" };
  const next = sections.find((s) => sectionSummary(record, s).state === "available");
  if (next) return { kind: "next", sectionId: next.id };
  const unfinished = sections.find((s) => sectionSummary(record, s).state !== "completed");
  return unfinished ? { kind: "next", sectionId: unfinished.id } : null;
};
