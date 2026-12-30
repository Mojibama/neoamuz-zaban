# Event model (disabled)

`appConfig.analyticsConsent` is `false` and the sink does nothing: nothing is stored or sent.

Fields: `name`, `time`, `pathId`, and where relevant `unitId`, `sectionId`, `activity`, `correct`.
Typed answers and help questions are never part of an event.

Names: course_started, unit_opened, section_opened, activity_started, activity_completed,
answer_submitted, answer_incorrect, help_requested, tutor_launched, session_completed
(a practice set answered in full).

Before switching it on: a consent screen, a privacy notice, and a decision on retention.
