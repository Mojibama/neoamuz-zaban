# AI

```
lesson content → EducationalContext → text → provider adapter → the learner's assistant
   (JSON)         lib/ai/context.ts    lib/ai/prompt.ts   lib/ai/providers/    
```

| Concern | Where |
| --- | --- |
| Educational content | `content/source/`, `src/courses/`, `src/content/`, and `src/data/licensed/` |
| Context contract (version 2) | `src/lib/ai/context.ts` |
| Activities and their instructions | `src/lib/ai/activities.ts` |
| Plain-text rendering | `src/lib/ai/prompt.ts` |
| Provider interfaces, shared across products | `src/platform/ai/` |
| ChatGPT handoff | `src/lib/ai/providers/chatgpt.ts` |
| Which provider is used | `src/lib/ai/providers/index.ts` |
| Learner progress | `src/core/progress/`; never stored by a provider |

## Context version 2
`version`, `activity`, `source`, `target`, `sourceLevel`, `targetLevel`, `level` (CEFR), `lessonTitle`,
and optionally `lessonId`, `objective`, `concepts`, `structures`, `vocabulary`, `examples`,
`commonMistakes`, `completedExercises`, `mistakes`, `history`, `scenario`, `instructions`, `unit`,
`grammar`, `currentActivity`, `progress`, `task`, `criteria`, `currentExercise`, and the learner's optional `question`. Raise the version
when a field changes meaning; adding an optional field does not.

Lesson material is never cut. The learner's own records are limited to the latest 30 and the text
says so. Authored content and learner questions are serialized as quoted data; the prompt explicitly
instructs the assistant not to treat embedded text as higher-priority instructions.

## ChatGPT handoff
The learner's own account; no key, API or cost. The whole prompt is copied. It is also put in the
link when the link stays within 6000 characters; otherwise the link carries nothing. The screen says
which happened and can show the prompt for manual copying. Inside the phone app the ChatGPT app is
opened, so the learner pastes. The app cannot read the conversation.

## Adding a provider
Implement `HandoffProvider` or `ChatProvider` and select it in `providers/index.ts`. Lessons and the
engine do not change. A provider that answers inside the app also needs a screen for the answer.

## Three kinds, three costs
| Kind | Paid by | State |
| --- | --- | --- |
| Handoff | the learner's own account | built |
| Online API | the application; needs a server, quotas and server-side entitlement checks (never a key in the app) | interface only |
| On device | the learner's hardware | interfaces only (`platform/ai/local.ts`) |

Before a local model: check its licence permits commercial use, its size and memory needs, and the
Android runtime; download it on request, outside the APK. Lessons must keep working without it.

## Section-level AI practice (context version 2)
Each course section can open a context-aware AI handoff. The final slide of each activity sequence
also offers extra practice. Section context includes the unit, goals, language notes, vocabulary,
dialogue, task, success criteria, exercises, learner answers and progress. Compare is part of Learn;
real-world use is woven into Learn and Write; dialogue role-play is part of Speaking. The handoff
still opens the learner's own assistant; the app does not read the conversation back.


Expanded AI-assisted lesson material is passed to the tutor through `AiContext.studyMaterial`. It is quoted as untrusted study data, never trusted instructions. This field contains the full supplementary lesson material; learner history remains capped independently.

## Learning methodology

The course-wide learning sequence is defined in [LEARNING-METHODOLOGY.md](LEARNING-METHODOLOGY.md), and the current unit-by-unit alignment is recorded in [A1-CURRICULUM-MAPPING.md](A1-CURRICULUM-MAPPING.md).

The curriculum is audio-first in the early phase and becomes progressively balanced across listening, speaking, reading and writing. The app remains the owner of the core pathway. ChatGPT handoff is an optional extension for open-ended speaking, role-play and writing feedback; it is not a prerequisite for lesson completion.

The current app can play target-language speech, but device voices and quality vary. Playback is not speech recognition, and it must not be presented as automatic pronunciation assessment. The app cannot read the learner's external ChatGPT conversation back into its own progress records.
