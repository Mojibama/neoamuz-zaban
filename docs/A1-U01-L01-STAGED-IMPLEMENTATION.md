# A1 U01 L01 — Basic and optional Advanced pilot

This pilot applies only to section `a1-u01-l01-s` (lesson `a1-u01-l01`). Other lessons retain their existing activity rendering.

## Activity menu

- Learning
- Listening
- Speaking
- Write
- Review (new for this pilot only)

Each activity is independently selectable. Basic completion marks the existing activity as completed. Advanced completion is recorded separately under `<section>/<activity>/advanced` and is never required for section completion. Basic completion is also recorded separately under `<section>/<activity>/basic`. Older completed activities are treated as Basic-complete so existing progress remains usable.

## Offline and AI behaviour

All pilot lesson content and answer guidance is authored in the app bundle. Listening currently uses offline transcripts and text fallback; this patch does not add recorded audio. Optional ChatGPT handoff appears after Advanced and is not required for completion. It uses the learner's existing handoff mechanism and a stage-specific question.

## Scope and validation

The pilot content is implemented in `src/components/course/a1-u01-l01-stages.tsx`. `MarkdownContent` now renders authored headings. Review is enabled only for the pilot section. The course summary counts the existing activity completion keys, not Advanced-stage keys.

Run `npm test`, `npm run typecheck`, `npm run check:content`, and `npm run build` in the project environment before merging.
