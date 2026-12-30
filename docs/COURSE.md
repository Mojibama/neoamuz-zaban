# The unit-and-section course

Course → Unit → Section → Activity.

- **Authority:** `content/source/Frenchie_A1_Original_Content_for_Claude.md`. Edit it, then run
  `node scripts/build-a1.mjs`. CI runs `--check`, so a stale `src/courses/en-fr-a1.json` fails.
- A section lists its lesson ids; today each holds one lesson.
- The four thematic clusters are presentation, set in `scripts/build-a1.mjs`, not authored text.
- Learning is a slide sequence. It always includes a language-comparison slide, alongside the
  goals, core language, meaning and use, success criteria, and the section's real-world task.
- Listen, Speaking, and Write are also slide sequences. Dialogue and role-play belong to Speaking;
  real-world use is woven into Learning and Write rather than exposed as a separate activity.
- Write: two quoted options make a choice; short answers are typed and checked against the key
  (accents count; a learner can mark their own answer as also right); open tasks are self-checked.
  Write counts as completed when every item has been answered, right or wrong.
- Pronunciation is never scored. Speaking is marked done by the learner.
- Every section has a section-aware AI handoff; each activity sequence ends with an extra-practice
  handoff. The prompt receives the section's task, criteria, examples, exercises and learner progress.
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


## AI-assisted A1 expansion (units 1–4)

The 16 Markdown lessons in `content/ai-generated-a1/` are supplementary educational drafts generated with ChatGPT. They are parsed into `src/courses/ai-generated-a1-supplements.json` by `scripts/build-ai-a1-supplements.mjs` and attached to matching authored lesson IDs by the content repository. The original course source and existing section data remain intact. Supplementary material is presented in Learning, Listen, Speaking and Write sequences, and is included as quoted study data in the section-aware AI prompt.

These drafts require editorial and French-language review before being treated as final curriculum. Their presence does not establish independent source verification or a blanket licence for any material they may reproduce. Run `node scripts/build-ai-a1-supplements.mjs` after editing the Markdown; `npm run check:content` verifies the generated data is current.

Supplemental lessons are mapped to existing sections by topic in `scripts/build-ai-a1-supplements.mjs`, not by assuming that a source lesson ID means the same thing as the current section at that position. Several supplemental drafts can enrich one existing section. The 48-section roadmap and its stable progress IDs are unchanged.
