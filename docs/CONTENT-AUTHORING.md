# Writing content

Content is plain JSON under `src/content/`. Every file has a `"kind"`: `concept`, `language`, `path`
or `lesson`. File names and folders are free; the build picks up every `.json` file there. No code
needs to change. The exact rules are in `src/core/content/schema.ts`; a complete working example of
all of them is in `src/content/demo/` (placeholder text only, not course material).

```
src/content/
  concepts/            one file per communicative concept
  languages/en/  fr/   how each language expresses concepts, and its vocabulary
  learning-paths/en-fr/path.json    order of units, assessments, settings
  learning-paths/en-fr/lessons/     one file per lesson
  demo/                placeholder example, shown only under Content preview
```

Ids use lower-case letters, digits, `-` and `_`. **Never change or reuse an id after release**:
progress is stored against it.

Explanations are written per source language: `{ "en": "…" }`, later also `"fa"`, `"de"` …

## An A1 lesson in four steps

The angle-bracket text is yours to replace.

**1. The concept** — `concepts/ownership_001.json`

```json
{
  "kind": "concept",
  "id": "ownership_001",
  "topic": "possession",
  "level": "A1",
  "title": { "en": "<Saying what you have>" },
  "objective": { "en": "<What the learner will be able to say>" },
  "related": [],
  "prerequisites": []
}
```

**2. How each language says it** — one file in `languages/en/`, one in `languages/fr/`

```json
{
  "kind": "language",
  "language": "fr",
  "structures": [{ "id": "fr_<name>", "name": { "en": "<name>" }, "form": "<pattern in French>" }],
  "realizations": [
    {
      "id": "fr_ownership_1",
      "concept": "ownership_001",
      "structures": ["fr_<name>"],
      "examples": [{ "id": "fr_own_ex_1", "text": "<French sentence>", "translations": { "en": "<meaning>" } }],
      "usage": [{ "context": { "en": "<when to use it>" } }],
      "exceptions": [{ "en": "<exception>" }]
    }
  ],
  "vocabulary": [
    { "id": "fr_w_<word>", "expression": "<French>", "meanings": { "en": "<English>" }, "level": "A1", "concept": "ownership_001" }
  ]
}
```

A concept may have several realizations in one language, and one structure may serve several
concepts. Nothing assumes a one-to-one match. Vocabulary may also have `pronunciation`, `ipa`,
`partOfSpeech`, `gender` (only where the language has it), `example`, `notes`, `extra`.

**3. The lesson** — `learning-paths/en-fr/lessons/a1-ownership.json`

```json
{
  "kind": "lesson",
  "id": "en-fr-a1-ownership",
  "path": "en-fr",
  "level": "A1",
  "status": "draft",
  "title": "<title>",
  "objective": "<objective>",
  "concepts": ["ownership_001"],
  "vocabulary": ["fr_w_<word>"],
  "stages": [
    { "id": "s1", "type": "context", "blocks": [{ "type": "text", "text": "<situation>" }] },
    { "id": "s2", "type": "concept", "blocks": [{ "type": "realization", "language": "source", "concept": "ownership_001" }] },
    { "id": "s3", "type": "target", "blocks": [{ "type": "realization", "language": "target", "concept": "ownership_001" }] },
    { "id": "s4", "type": "compare", "blocks": [{ "type": "comparison", "rows": [{ "aspect": "<…>", "source": "<…>", "target": "<…>" }] }] },
    { "id": "s5", "type": "guided", "exercises": [
      { "id": "en-fr-own-01", "type": "multiple_choice", "concept": "ownership_001",
        "prompt": "<instruction>", "question": "<French>", "choices": ["<a>", "<b>"], "answer": 0 }
    ] }
  ],
  "completion": { "minScore": 70 }
}
```

Stages are optional and can be in any number. Types: `context`, `concept`, `target`, `compare`,
`pitfalls`, `guided`, `independent`, `review`. Block types: `text`, `realization`, `comparison`,
`mistake` (`wrong`, `right`, `explanation`), `examples` (`items: [{target, source}]`).

**4. Put it on the roadmap** — in `learning-paths/en-fr/path.json`

```json
"units": [{ "id": "a1-u1", "level": "A1", "title": "<unit title>", "lessons": ["en-fr-a1-ownership"] }]
```

## Exercise types

All have `id`, `type`, `concept`, `prompt`, and optionally `hint`, `feedback: {correct, incorrect}`.

| type | other fields |
| --- | --- |
| `multiple_choice` | question, choices, answer (index from 0), choiceFeedback? |
| `fill_blank` | sentence (with `___`), answers |
| `build_sentence` | meaning, answer, distractors? |
| `translate` | meaning, answers |
| `transform` | original, answers |
| `matching` | pairs: [[target, source], …] |
| `error_correction` | incorrect, answers |
| `listening` | audioText, choices, answer, question? |
| `reading` | passage, question, choices, answer |
| `speaking` | cue, model? (not graded) |
| `conversation` | scenario, opening? (not graded, practised in ChatGPT) |

Typed answers ignore capitals, extra spaces and final punctuation, but not accents. List every
acceptable answer.

Assessments go in the path file:
`"assessments": [{ "id", "level", "title", "after": [lessonIds], "passingScore": 70, "exercises": [...] }]`.

## Check and publish

```
node scripts/validate-content.mjs
```

It reports duplicate ids, unknown language codes or levels, broken references, missing explanations and
duplicates. The Android build runs it too and stops on errors. In the app, a lesson with errors is
left out instead of crashing.

In the app: Home → Change → Content preview lists every lesson, drafts included. Set
`"status": "published"` to show a lesson to learners.

## New direction

Add `learning-paths/<any-folder>/path.json` with `"source"`, `"target"`, `"status": "active"`,
`"contentSource": "engine"`, plus lessons, the language files they need, and source-language text on
the concepts and realizations. It appears in the setup screen as soon as one lesson is published.

The languages come only from the `source` and `target` fields. The path `id` is a free name
(`en-zh-Hans`, `course_7`); nothing splits it. A reverse direction is a separate path. Only one
active path per source and target pair.

## New language

1. Add one entry to `src/core/languages/definitions.ts`. Nothing else lists languages.

```ts
{ code: "zh-Hans", nativeName: "简体中文", englishName: "Chinese (Simplified)",
  script: "Hans", ttsLang: "zh-CN", pronunciation: { notation: "romanization" } },
```

| field | meaning |
| --- | --- |
| `code` | BCP-47 tag, exact case: `ru`, `pt-BR`, `zh-Hans`, `es-419`. Used as the key everywhere |
| `script` | a key of `src/core/languages/scripts.ts`; sets text direction and whether words are spaced |
| `ttsLang` | voice asked of the device |
| `sttLang` | optional, for later speech recognition |
| `pronunciation` | optional: `notation` (`ipa`, `respelling`, `romanization`), `diacritics` |

A script missing from `scripts.ts` needs one row there (`name`, `dir`, `spaced`).

2. Add content: `languages/<code>/*.json` with `"language": "<code>"`, and a path. Any folder names
   work; new JSON files are found automatically.
3. Run `node scripts/validate-content.mjs`.

Scripts written without spaces (Chinese, Japanese, Thai …): in `build_sentence`, put spaces in
`answer` where the tiles should be cut (`"甲乙 丙丁"`). Without spaces the device cuts the words,
and its quality varies. Spaces are ignored when answers are compared.

Localised text is matched on the exact code: `pt-BR` text is written under `"pt-BR"`, not `"pt"`.

Interface translation (buttons, not lessons) is separate: copy `src/i18n/en.ts` and register it in
`src/lib/i18n.ts`.
