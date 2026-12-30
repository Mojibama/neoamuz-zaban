# The unit-and-section course

Course → Unit → Section → Activity.

- **Authority:** `content/source/Frenchie_A1_Original_Content_for_Claude.md`. Edit it, then run
  `node scripts/build-a1.mjs`. CI runs `--check`, so a stale `src/courses/en-fr-a1.json` fails.
- A section lists its lesson ids; today each holds one lesson.
- The four thematic clusters are presentation, set in `scripts/build-a1.mjs`, not authored text.
- Activities appear only with material: Compare only where "Meaning and use" compares with English.
- Practice: two quoted options make a choice; short answers are typed and checked against the key
  (accents count; a learner can mark their own answer as also right); open tasks are self-checked.
  Practice counts as completed when every item has been answered, right or wrong.
- Pronunciation is never scored. Speak and Real-life Use are marked done by the learner.
- The end-of-course assessment blueprint in the source is not implemented.

## Progress (schema 3)
Each path record gained `course`: activity states, exercise answers, last section and the latest
200 state changes. Version 2 data is copied to `premiers-pas-progress.backup-v2` before the first
rewrite. The unverified legacy course content has been removed. Existing legacy progress fields remain stored for backward compatibility, but no progress is transferred to new sections because equivalence has not been established.

## Recommendation
`localRecommendation` in `src/core/course/progress.ts`: unfinished activity, then missed questions in the active course, then the first section not started. Replace it with another
`RecommendationProvider` later.

## Data access
Screens read through `contentRepository` and write through `progressRepository`
(`src/data/repositories/`). A server would be added behind these two; `src/config/app.ts` has no
server address today. Sync, subscription and AI provider interfaces are in `src/platform/`.
