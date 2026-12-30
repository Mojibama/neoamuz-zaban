import { CourseRoadmap } from "@/components/course/roadmap";
import { ClassicPathPage } from "@/components/legacy/classic-path";
import { useCourse } from "@/components/course/use-course";
import { EngineRoadmap } from "@/components/engine/roadmap";
import { Unavailable } from "@/components/engine/unavailable";
import { LoadingState } from "@/components/ui/states";
import { usePath } from "@/lib/learning";
import { createFileRoute } from "@tanstack/react-router";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/path")({
  // Which unit is open. In the address, so the back button returns to the road.
  validateSearch: (search: Record<string, unknown>): { unit?: string } => (typeof search.unit === "string" ? { unit: search.unit } : {}),
  component: RoadmapRoute,
});

function RoadmapRoute() {
  const hydrated = useHydrated();
  const { path, legacy } = usePath();
  const { course } = useCourse();
  const { unit } = Route.useSearch();
  if (!hydrated) return <LoadingState />;
  if (legacy) return <ClassicPathPage />;
  if (course) return <CourseRoadmap course={course} unitId={unit} />;
  return path ? <EngineRoadmap path={path} /> : <Unavailable />;
}
