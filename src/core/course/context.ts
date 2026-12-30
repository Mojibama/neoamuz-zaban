/** Turns a section and the learner's record into the data an assistant needs. */
import type { AiContext } from "../../lib/ai/context.ts";
import type { CourseRecord } from "../progress/model.ts";
import { ACTIVITY_NAMES, activitiesOf, activityState, sectionSummary, type Activity } from "./progress.ts";
import type { Course, Section, Unit } from "./types.ts";

const plain = (text: string) => text.replace(/\*\*|`/g, "");

export function sectionContext(
  course: Course, unit: Unit, section: Section, record: CourseRecord,
  levels: { sourceLevel: string; targetLevel: string }, activity?: Activity, question?: string,
): AiContext {
  const summary = sectionSummary(record, section);
  const done = activitiesOf(section).filter((a) => activityState(record, section.id, a) === "completed");
  const answered = section.exercises.filter((e) => record.answers[e.id]);
  return {
    source: course.source,
    target: course.target,
    ...levels,
    level: course.level,
    lessonId: section.lessons.join(", "),
    lessonTitle: section.title,
    unit: `${unit.number}. ${unit.title}`,
    objective: section.goals.join(" "),
    concepts: [unit.outcome],
    grammar: section.note ? [plain(section.note)] : [],
    vocabulary: section.phrases.map((p) => (p.source ? `${p.target} = ${p.source}` : p.target)),
    examples: section.dialogue.map((d) => `${d.speaker}: ${d.text}`),
    completedExercises: answered.filter((e) => record.answers[e.id]!.correct).map((e) => plain(e.prompt)),
    mistakes: answered.filter((e) => !record.answers[e.id]!.correct).map((e) => `${plain(e.prompt)} (expected: ${e.answer})`),
    currentActivity: activity ? ACTIVITY_NAMES[activity] : undefined,
    progress: `${summary.done} of ${summary.total} activities of this section completed${done.length ? ` (${done.map((a) => ACTIVITY_NAMES[a]).join(", ")})` : ""}`,
    ...(question?.trim() ? { question: question.trim() } : {}),
  };
}
