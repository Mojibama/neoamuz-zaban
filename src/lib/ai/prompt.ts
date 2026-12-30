/** Writes the educational context as plain text that any assistant can follow. No network here. */
import { language } from "../../core/languages/registry.ts";
import { SCRIPTS } from "../../core/languages/scripts.ts";
import { AI_ACTIVITIES, TASKS, type AiActivity } from "./activities.ts";
import { buildContext, type AiContext, type EducationalContext } from "./context.ts";

export { AI_ACTIVITIES, type AiActivity } from "./activities.ts";
export { buildContext, CONTEXT_VERSION, type AiContext, type EducationalContext } from "./context.ts";

/** The learner's own records grow without end; lesson material is never shortened. */
export const HISTORY_LIMIT = 30;

export function renderPrompt(context: EducationalContext): string {
  const source = language(context.source).englishName;
  const { englishName: target, script } = language(context.target);
  const list = (title: string, items?: string[]) => (items?.length ? [`${title}:`, ...[...new Set(items)].map((i) => `- ${i}`)] : []);
  const recent = (title: string, items: string[] = []) => {
    const all = [...new Set(items)];
    return list(all.length > HISTORY_LIMIT ? `${title} (latest ${HISTORY_LIMIT} of ${all.length})` : title, all.slice(-HISTORY_LIMIT));
  };
  return [
    `You are my ${target} tutor. My source language is ${source} (my level in it: ${context.sourceLevel}). I am learning ${target} (my level: ${context.targetLevel}).`,
    "",
    "Rules:",
    `1. Give every explanation, instruction, hint and piece of feedback in ${source}.`,
    `2. Do all the practice itself in ${target}.`,
    `3. Never explain in any language other than ${source}.`,
    "4. Compare the meaning and real use of the two languages, not only the names of grammar forms.",
    `5. Never assume a ${source} structure has a direct ${target} equivalent.`,
    `6. Keep your ${source} explanations suited to a ${context.sourceLevel} reader of ${source}.`,
    `7. Correct my ${target} mistakes and explain each one in ${source}.`,
    `8. Do not introduce ${target} structures above level ${context.level} unless they are really needed.`,
    ...(script === "Latn" ? [] : [`Write ${target} in its own script (${SCRIPTS[script].name}).`]),
    "",
    ...(context.unit ? [`Unit: ${context.unit}`] : []),
    `Lesson (CEFR ${context.level}): ${context.lessonTitle}`,
    ...(context.lessonId ? [`Lesson ID: ${context.lessonId}`] : []),
    ...(context.objective ? [`Communicative objective: ${context.objective}`] : []),
    ...list("Concepts", context.concepts),
    ...list(`${target} structures`, context.structures),
    ...list("How the language works here", context.grammar),
    ...list("Vocabulary", context.vocabulary),
    ...list("Example sentences", context.examples),
    ...list("Common mistakes to watch for", context.commonMistakes),
    ...recent("Exercises I have completed", context.completedExercises),
    ...recent("Mistakes I have made", context.mistakes),
    ...recent("Earlier practice of this lesson", context.history),
    ...(context.scenario ? [`Scenario: ${context.scenario}`] : []),
    ...(context.currentActivity ? [`I am on the activity: ${context.currentActivity}`] : []),
    ...(context.progress ? [`My progress: ${context.progress}`] : []),
    ...(context.question ? [`What I need help with: ${context.question}`] : []),
    "",
    `Activity: ${AI_ACTIVITIES[context.activity]}. ${TASKS[context.activity](target)}`,
    ...(context.instructions ? [context.instructions] : []),
  ].join("\n");
}

export const buildPrompt = (context: AiContext, activity: AiActivity) => renderPrompt(buildContext(context, activity));
