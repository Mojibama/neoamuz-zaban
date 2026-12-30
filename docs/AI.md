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
`grammar`, `currentActivity`, `progress`, and the learner's optional `question`. Raise the version
when a field changes meaning; adding an optional field does not.

Lesson material is never cut. The learner's own records are limited to the latest 30 and the text
says so.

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

## Shared AI Tutor (context version 2)
`/tutor` offers "I want to learn", "I want to practice" and "I need help". The context adds the
unit, section, how the language works there, the current progress and an optional question. It is
still a prompt and link for the learner's own assistant; nothing is read back.
