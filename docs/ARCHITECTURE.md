# Architecture

| Layer | Where |
| --- | --- |
| Languages | `src/core/languages/`: `definitions.ts` (the list), `scripts.ts`, `registry.ts` (validation) |
| Content schemas, validation, catalog, path selector | `src/core/content/` |
| Answer checking | `src/core/engine/check.ts` |
| Stored progress and migration | `src/core/progress/model.ts`, `src/lib/progress.ts` |
| AI context and prompts, ChatGPT adapter | `src/lib/ai/` (see `AI.md`) |
| Shared, product-independent boundaries | `src/platform/`: `ai`, `entitlements`, `sync`, `speech` (see `FUTURE.md`) |
| Brand names and logo | `src/brand/` (see `BRAND.md`) |
| Data licences | `LICENSING.md` |
| Speech | `src/lib/speech.ts` over `speech-engine.ts` (replaced by the Android build) |
| Lesson screens | `src/components/engine/` |
| Routes | `/setup`, `/learn/$pathId`, `/learn/$pathId/$lessonId`, `/studio` |
| Content | `src/content/` |
| Bundled A1 course | `src/courses/en-fr-a1.json` and `src/core/course/` |

## Progress

Storage key `premiers-pas-progress`, schema version 3:

```
{ activePathId, profile: { proficiency: {fr: "A1", en: "B2"}, speechRate },
  migrationIssue,
  paths: { "en-fr": { source, target, streak, lastDay, lastLesson,
                      lessons, exercises, conversations, leitnerCards,
                      …retired legacy records (kept for compatibility) } } }
```

Proficiency belongs to a language; everything else belongs to a path. "Reset" clears one path.
Actions write to the active path, or to the path a lesson belongs to. Storage is read once, and
nothing is shown from it before hydration finishes.

## Limits

- The active English-to-French A1 course is the bundled 12-unit, 48-section NeoAmuz course. Separately licensed CC BY-SA verb and phrase references remain available with attribution.
- The active course is A1 only. The verb tables and phrase collection are separate CC BY-SA reference datasets with required attribution and share-alike conditions.
- Only the English interface exists. Lesson text is shown right-to-left for Persian and Arabic and has
  been tried with short test sentences only, not real course material; menus stay left-to-right.
- Localised text needs the exact language code; there is no `pt-BR` → `pt` fallback.
- Vertical writing is not supported. Fonts and voices for non-Latin scripts are the device's own.
- AI prompt instructions are written in English; they tell ChatGPT to explain in the source language.
- No speech recognition or pronunciation assessment.
- The app works without AI and lessons are bundled in it. Fonts and the Wiktionary page need a
  network; offline the device's fonts are used.
