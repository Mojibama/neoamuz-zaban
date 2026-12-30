/** Where screens get course content. A remote or versioned source replaces this object only. */
import file from "@/courses/en-fr-a1.json";
import supplementFile from "@/courses/ai-generated-a1-supplements.json";
import type { Course, SupplementalLesson } from "@/core/course/types";

export type ContentRepository = { courseFor(pathId: string): Course | null };

const supplementData = supplementFile as unknown as { lessons: SupplementalLesson[] };
const supplements = new Map<string, SupplementalLesson[]>();
for (const lesson of supplementData.lessons) {
  const existing = supplements.get(lesson.sectionId) ?? [];
  existing.push(lesson);
  supplements.set(lesson.sectionId, existing);
}
const base = file as unknown as Course;
const bundled: Course = {
  ...base,
  units: base.units.map((unit) => ({
    ...unit,
    sections: unit.sections.map((section) => ({
      ...section,
      supplemental: supplements.get(section.id) ?? [],
    })),
  })),
};
export const contentRepository: ContentRepository = { courseFor: (pathId) => (bundled.pathId === pathId ? bundled : null) };
