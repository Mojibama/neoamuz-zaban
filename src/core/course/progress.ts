/** What is done, what is under way and what to suggest next. Pure functions over stored records. */
import type { CourseRecord } from "../progress/model.ts";
import type { Course, Exercise, Section, Unit } from "./types.ts";

export const ACTIVITIES = ["learn", "vocabulary", "conversation", "practice", "review"] as const;
export type Activity = (typeof ACTIVITIES)[number] | "listen" | "speak" | "compare" | "reallife";
export const ACTIVITY_NAMES: Record<Activity, string> = {
  learn: "Learning", vocabulary: "Vocabulary", conversation: "Conversation",
  practice: "Writing", review: "Review", listen: "Listen", speak: "Speaking",
  compare: "Compare", reallife: "Real-life Use",
};
export type State = "completed" | "in_progress" | "available";

/** Only activities the section has material for. */
export function activitiesOf(section: Section): Activity[] {
  const has: Record<(typeof ACTIVITIES)[number], boolean> = {
    learn: true,
    vocabulary: section.phrases.length > 0,
    conversation: section.phrases.length > 0 || section.dialogue.length > 0,
    practice: section.exercises.length > 0,
    // The pilot lesson has its own short, repeatable review activity.
    review: section.id === "a1-u01-l01-s",
  };
  return ACTIVITIES.filter((a) => has[a]);
}

export const activityKey = (sectionId: string, activity: Activity) => `${sectionId}/${activity}`;
export const activityState = (record: CourseRecord, sectionId: string, activity: Activity): State => {
  const current = record.activities[activityKey(sectionId, activity)]?.status;
  if (current) return current;
  // Preserve completion from the retired separate Listening/Speaking cards.
  if (activity === "conversation") {
    const legacy = ["listen", "speak"].map((old) => record.activities[activityKey(sectionId, old as Activity)]?.status);
    if (legacy.includes("completed")) return "completed";
    if (legacy.includes("in_progress")) return "in_progress";
  }
  return "available";
};

export function sectionSummary(record: CourseRecord, section: Section) {
  const all = activitiesOf(section);
  const done = all.filter((a) => activityState(record, section.id, a) === "completed").length;
  const touched = all.some((a) => activityState(record, section.id, a) !== "available");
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
    const [sectionId, storedActivity] = key.split("/") as [string, Activity];
    const activity: Activity = storedActivity === "listen" || storedActivity === "speak" ? "conversation" : storedActivity;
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
