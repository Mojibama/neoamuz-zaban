# Licences of code and content

This is a register, not legal advice. Licences below are as recorded in the project; they have not
been re-checked against the sources.

**The app must not be sold, or earn money, with the current word list.**

| Material | Files | Origin | Licence | Commercial use |
| --- | --- | --- | --- | --- |
| Word list, 5132 entries with examples | `src/legacy/en-fr/vocab.json` | Mon Vocab (Lexique 4, Wiktionary, Tatoeba, FLELex), converted | CC BY-NC-SA 4.0 | **No** |
| Verb tables, phrase book | `src/legacy/en-fr/verbs.json`, `expressions.json`; old copies `src/data/verbs.json`, `expressions.json` in the repository | Adapted from *Learn French for Beginners*, Avtar Singh | CC BY-SA 4.0 | Yes, with credit; adaptations stay CC BY-SA |
| Lessons, roadmap | `src/legacy/en-fr/course.json`, `path.json` | Recorded as written for this project; lesson plan modelled on `FrenchStudy/French-Study-App` and may draw on it. The owner states permission. Not verified | No written licence on file | **Confirm first** |
| Conversations, grammar tables | `src/data/dialogues.ts`, `grammar.ts`; `legacy/en-fr/pronunciation.ts` | Recorded as written for this project | Owner's, to confirm | Confirm |
| Dictionary page text | fetched while used | Wiktionary | CC BY-SA | Yes, with credit |
| Videos, outside dictionaries | links only | YouTube and others | Their terms | Links only; copy nothing |
| Fonts | loaded from Google Fonts | Outfit, Vazirmatn | SIL OFL | Yes |
| Icons | `lucide-react` | Lucide | ISC | Yes |
| Demo and test text | `src/content/demo/`, `scripts/fixtures/` | Placeholders | Project's own | Not course material |

Application code is separate from these datasets; putting a dataset in the app does not change the
dataset's licence. No audio files are shipped: speech comes from the device.

## Replacing the restricted word list (needs approval)
1. Keep it, with credit, while the app is free and earns nothing. Or ask the authors for a
   commercial licence; each underlying source's terms still apply.
2. Otherwise write an own A1/A2 word list alongside the new lessons, or use data whose licence
   permits commercial use, checked source by source.
3. Switch new lessons to the new words first. Saved Leitner cards hold their own text, so they
   survive; then remove the old file and its word search together, and tell learners.

## New content
Every new file needs a recorded author and licence here before release. Do not copy textbooks,
commercial exercises or recordings. Publicly visible does not mean reusable.

Credit shown in the app: `src/brand/credits.tsx` (desktop sidebar and the learning-path screen).
