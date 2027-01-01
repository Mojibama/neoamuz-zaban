/** Turns a section and the learner's record into the data an assistant needs. */
import type { AiContext } from "../../lib/ai/context.ts";
import type { CourseRecord } from "../progress/model.ts";
import { ACTIVITY_NAMES, coreActivitiesOf, activityState, sectionSummary, type Activity } from "./progress.ts";
import type { Course, Section, Unit } from "./types.ts";

const plain = (text: string) => text.replace(/\*\*|`/g, "");

export function sectionContext(
  course: Course, unit: Unit, section: Section, record: CourseRecord,
  levels: { sourceLevel: string; targetLevel: string }, activity?: Activity, question?: string,
): AiContext {
  const summary = sectionSummary(record, section);
  const done = coreActivitiesOf(section).filter((a) => activityState(record, section.id, a) === "completed");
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
    task: section.task,
    criteria: section.criteria,
    currentExercise: activity === "practice"
      ? section.exercises.map((e) => `${e.prompt} | expected response: ${e.answer}`).join("\n")
      : undefined,
    concepts: [unit.outcome, ...(section.supplemental ?? []).flatMap((lesson) => lesson.objectives.map((block) => plain(block.body)))],
    studyMaterial: section.supplemental?.length ? section.supplemental.map((lesson) => [
      `Expanded lesson: ${lesson.title}`,
      ...lesson.slides.map((block) => `${block.title}\n${block.body}`),
      ...lesson.grammar.map((block) => `${block.title}\n${block.body}`),
      ...lesson.vocabulary.map((block) => `${block.title}\n${block.body}`),
      ...lesson.expressions.map((block) => `${block.title}\n${block.body}`),
      ...lesson.dialogues.map((block) => `${block.title}\n${block.body}`),
      ...lesson.writing.map((block) => `${block.title}\n${block.body}`),
      ...lesson.speaking.map((block) => `${block.title}\n${block.body}`),
      ...lesson.assessment.map((block) => `${block.title}\n${block.body}`),
      ...lesson.aiContext.map((block) => `${block.title}\n${block.body}`),
    ].join("\n\n")).join("\n\n---\n\n") : undefined,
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
