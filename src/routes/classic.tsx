import { createFileRoute } from "@tanstack/react-router";
import { ClassicPathPage } from "@/components/legacy/classic-path";

/** The roadmap of the original A1 course, kept with its progress. */
export const Route = createFileRoute("/classic")({ component: ClassicPathPage });
