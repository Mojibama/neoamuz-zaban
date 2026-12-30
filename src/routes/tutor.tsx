import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, LifeBuoy, PenLine } from "lucide-react";
import { useState } from "react";
import { useCourse } from "@/components/course/use-course";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { SelectField } from "@/components/ui/field";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { sectionContext } from "@/core/course/context";
import { allSections, findSection } from "@/core/course/progress";
import type { Course } from "@/core/course/types";
import { track } from "@/data/repositories/events";
import type { AiActivity } from "@/lib/ai/prompt";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import { levels, usePath } from "@/lib/learning";
import { useHydrated, useProgress, type CourseRecord } from "@/lib/progress";

export const Route = createFileRoute("/tutor")({ component: TutorRoute });

/** Three ways in, one tutor. Each offers the activities that fit it. */
const INTENTS = [
  { id: "learn", label: "I want to learn", icon: BookOpen, activities: ["compare", "grammar", "review"] },
  { id: "practice", label: "I want to practice", icon: PenLine, activities: ["conversation", "roleplay", "exercises", "assessment"] },
  { id: "help", label: "I need help", icon: LifeBuoy, activities: ["correction", "grammar"] },
] as const satisfies readonly { id: string; label: string; icon: unknown; activities: readonly AiActivity[] }[];

function TutorRoute() {
  const hydrated = useHydrated();
  const { course, record } = useCourse();
  if (!hydrated) return <LoadingState />;
  if (!course) return <EmptyState title={t("The AI Tutor needs a course. Choose English to French first.")} />;
  return <Tutor course={course} record={record} />;
}

function Tutor({ course, record }: { course: Course; record: CourseRecord }) {
  const { path } = usePath();
  const profile = useProgress((s) => s.profile);
  const [sectionId, setSectionId] = useState(() => (findSection(course, record.lastSection) ? record.lastSection : allSections(course)[0]!.id));
  const [intent, setIntent] = useState<(typeof INTENTS)[number]["id"] | null>(null);
  const [question, setQuestion] = useState("");
  const { unit, section } = findSection(course, sectionId)!;
  const chosen = INTENTS.find((i) => i.id === intent);
  return (
    <div>
      <h1 className="text-2xl">{t("AI Tutor")}</h1>
      <p className="mt-1 text-sm text-muted">{t("The app prepares a prompt about your lesson. You continue in your own assistant; the app never reads that conversation.")}</p>
      <div className="mt-4">
        <SelectField label={t("About this section")} value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
          {course.units.map((u) => (
            <optgroup key={u.id} label={`${u.number}. ${u.title}`}>
              {u.sections.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
            </optgroup>
          ))}
        </SelectField>
      </div>
      <div className="mt-4 grid gap-2" role="group" aria-label={t("What do you want to do?")}>
        {INTENTS.map(({ id, label, icon: Icon }) => (
          <button
            key={id} type="button" aria-pressed={intent === id}
            onClick={() => {
              setIntent(id);
              if (id === "help") track({ name: "help_requested", pathId: course.pathId, unitId: unit.id, sectionId });
            }}
            className={cn("flex min-h-14 items-center gap-3 rounded-lg border bg-card p-3 text-start font-semibold", intent === id ? "border-ai-strong bg-ai-soft text-ai-strong" : "border-line")}
          >
            <Icon className="size-5" aria-hidden="true" />
            {t(label)}
          </button>
        ))}
      </div>
      {intent === "help" ? (
        <label className="mt-4 block text-sm font-semibold text-muted">
          {t("What is unclear? (optional)")}
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} dir="auto" rows={3} maxLength={500} className="mt-1 w-full rounded-md border border-line bg-card p-3 text-base text-ink" />
        </label>
      ) : null}
      {chosen && path ? (
        <PracticeWithAI
          key={chosen.id}
          activity={chosen.activities[0]}
          only={chosen.activities}
          context={() => sectionContext(course, unit, section, record, levels(path, profile), undefined, chosen.id === "help" ? question : undefined)}
          onOpen={(activity) => track({ name: "tutor_launched", pathId: course.pathId, unitId: unit.id, sectionId, activity })}
        />
      ) : null}
    </div>
  );
}
