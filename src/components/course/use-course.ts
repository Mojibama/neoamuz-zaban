import { contentRepository } from "@/data/repositories/content";
import { findSection } from "@/core/course/progress";
import { usesCourseEngine } from "@/core/course/source";
import { usePath } from "@/lib/learning";
import { useLearner } from "@/lib/progress";

/** The course of the active path, if the path explicitly publishes the new engine. */
export function useCourse() {
  const { id, path } = usePath();
  // The bundled A1 course must not silently replace the legacy course before migration approval.
  const course = usesCourseEngine(path?.contentSource) ? contentRepository.courseFor(id) : null;
  const record = useLearner((p) => p.course);
  return { course, record };
}

export function useSection(sectionId: string) {
  const { course, record } = useCourse();
  const found = course ? findSection(course, sectionId) : null;
  return { course, record, unit: found?.unit, section: found?.section };
}
