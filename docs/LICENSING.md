# Licences of code and content

This register documents the known origins and licence information for code and learning content in NeoAmuz Zaban. It is not legal advice. Licence status and source attribution must be verified before commercial distribution. AI-assisted content should be reviewed for accuracy, originality, and any third-party material before release.

| Material | Files | Origin | Licence | Commercial use / conditions |
| --- | --- | --- | --- | --- |
| French verb tables | `src/data/licensed/verbs-cc-by-sa-4.0.json` | Adapted from *Learn French for Beginners*, Avtar Singh | CC BY-SA 4.0 | Yes, with attribution; adaptations must remain under CC BY-SA 4.0. |
| French phrase collection | `src/data/licensed/expressions-cc-by-sa-4.0.json` | Adapted from *Learn French for Beginners*, Avtar Singh | CC BY-SA 4.0 | Yes, with attribution; adaptations must remain under CC BY-SA 4.0. |
| New A1 course | `content/source/Frenchie_A1_Original_Content_for_Claude.md`, `src/courses/en-fr-a1.json` | Original material supplied for NeoAmuz Zaban | Owner-declared original | Intended as NeoAmuz-owned content; keep the source record and obtain the owner's written confirmation before external commercial distribution. |
| Grammar reference | `src/data/grammar.ts` | Newly drafted for NeoAmuz with AI assistance | NeoAmuz project material; editorial review pending | Prepared for commercial use; obtain proficient-speaker review before release. |
| Practice dialogues | `src/data/dialogues.ts` | Newly drafted for NeoAmuz with AI assistance | NeoAmuz project material; editorial review pending | Prepared for commercial use; obtain proficient-speaker review before release. |
| Pronunciation guide | `src/data/pronunciation.ts` | Newly drafted for NeoAmuz with AI assistance | NeoAmuz project material; editorial review pending | Prepared for commercial use; obtain proficient-speaker review before release. |
| Dictionary pages | fetched while used | Wiktionary | CC BY-SA | Attribute the source and licence when displaying reused text; avoid storing unreviewed copies. |
| Videos and outside dictionaries | links only | YouTube and other providers | Their terms | Links only; no copied content. |
| Fonts | loaded from Google Fonts | Outfit, Vazirmatn | SIL OFL | Yes, under OFL terms. |
| Icons | `lucide-react` | Lucide | ISC | Yes. |
| Demo and test text | `src/content/demo/`, `scripts/fixtures/` | Project placeholders | Project's own | Not course material. |

## Removed from the commercial source tree

The following unverified or non-commercial material has been removed and must not be reintroduced without documented rights:

- `src/legacy/en-fr/vocab.json` (CC BY-NC-SA 4.0; non-commercial).
- `src/legacy/en-fr/course.json` and `path.json` (no written licence on file; replaced by the original A1 course).
- `src/legacy/en-fr/pronunciation.ts`, `src/data/dialogues.ts` and `src/data/grammar.ts` previous versions (owner authorship/permission had not been confirmed; replaced with newly authored NeoAmuz material).
- A2 vocabulary previously extracted from the unverified legacy course (removed from the searchable word list).

The CC BY-SA datasets remain separate from NeoAmuz-authored course material. Their share-alike conditions continue to apply to adaptations of those datasets; they are not relicensed as proprietary NeoAmuz content. The older unused duplicate JSON copies formerly under `src/data/verbs.json` and `src/data/expressions.json` were removed. AI-drafted replacements were written specifically for this project and were not copied from third-party lessons; AI-assisted text may not qualify for exclusive copyright protection in every jurisdiction and still needs review by a proficient French speaker.

Every new file needs a recorded author and licence here before release. Publicly visible does not mean reusable.

## AI-assisted French A1 expansion

The 16 lesson drafts in `content/ai-generated-a1/` were generated with ChatGPT at the project owner's direction. They are retained as AI-assisted draft material, not represented as independently sourced or linguistically verified content. Before commercial release, review the French for accuracy and naturalness, check examples and exercises, and inspect any passages that may resemble third-party source material. AI generation alone does not establish a blanket licence, exclusivity, or freedom from third-party rights.
