/**
 * The event model for later measurement. Off by default: nothing is stored and nothing leaves the
 * device. Events carry ids only, never what the learner typed. See docs/EVENTS.md.
 */
export const EVENT_NAMES = [
  "course_started", "unit_opened", "section_opened", "activity_started", "activity_completed",
  "answer_submitted", "answer_incorrect", "help_requested", "tutor_launched", "session_completed",
] as const;

export type AppEvent = {
  name: (typeof EVENT_NAMES)[number];
  pathId: string;
  unitId?: string;
  sectionId?: string;
  activity?: string;
  correct?: boolean;
};

export type EventSink = { record(event: AppEvent & { time: string }): void };

export function createTracker(consent: () => boolean, sink: EventSink) {
  return (event: AppEvent) => {
    if (consent()) sink.record({ ...event, time: new Date().toISOString() });
  };
}
