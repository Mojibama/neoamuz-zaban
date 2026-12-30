/** Where screens write course progress. Sync later wraps this object; screens do not change. */
import { activityKey, activityState, type Activity } from "@/core/course/progress";
import type { Section, Unit } from "@/core/course/types";
import { track } from "@/data/repositories/events";
import { activeProgress, useProgress } from "@/lib/progress";

const record = () => activeProgress(useProgress.getState()).course;
const pathId = () => useProgress.getState().activePathId;
const ids = (unit: Unit, section: Section, activity?: Activity) => ({ pathId: pathId(), unitId: unit.id, sectionId: section.id, activity });

export const progressRepository = {
  openUnit(unit: Unit) {
    track({ name: "unit_opened", pathId: pathId(), unitId: unit.id });
  },
  openSection(unit: Unit, section: Section) {
    if (!record().started) track({ name: "course_started", pathId: pathId() });
    useProgress.getState().visitSection(section.id);
    track({ name: "section_opened", ...ids(unit, section) });
  },
  start(unit: Unit, section: Section, activity: Activity) {
    const fresh = activityState(record(), section.id, activity) === "available";
    useProgress.getState().setActivity(activityKey(section.id, activity), "in_progress");
    if (fresh) track({ name: "activity_started", ...ids(unit, section, activity) });
  },
  complete(unit: Unit, section: Section, activity: Activity) {
    useProgress.getState().setActivity(activityKey(section.id, activity), "completed");
    track({ name: "activity_completed", ...ids(unit, section, activity) });
  },
  completeStage(_unit: Unit, section: Section, activity: Activity, stage: "basic" | "advanced") {
    useProgress.getState().setActivity(`${section.id}/${activity}/${stage}`, "completed");
  },
  answer(unit: Unit, section: Section, exerciseId: string, correct: boolean) {
    useProgress.getState().answerExercise(exerciseId, correct);
    track({ name: "answer_submitted", ...ids(unit, section, "practice"), correct });
    if (!correct) track({ name: "answer_incorrect", ...ids(unit, section, "practice") });
  },
  endSession(unit: Unit, section: Section) {
    track({ name: "session_completed", ...ids(unit, section) });
  },
};
