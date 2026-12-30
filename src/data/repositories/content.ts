/** Where screens get course content. A remote or versioned source replaces this object only. */
import file from "@/courses/en-fr-a1.json";
import type { Course } from "@/core/course/types";

export type ContentRepository = { courseFor(pathId: string): Course | null };

const bundled = file as unknown as Course;
export const contentRepository: ContentRepository = { courseFor: (pathId) => (bundled.pathId === pathId ? bundled : null) };
