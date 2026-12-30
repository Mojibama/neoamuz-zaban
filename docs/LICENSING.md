# Licences of code and content

This is a register, not legal advice. Licences below are as recorded in the project; they have not
been re-checked against the sources.

**The non-commercial word list (`vocab.json`) is no longer part of the app.** It is still in the
repository (nothing was deleted), so do not redistribute the repository commercially with it.

| Material | Files | Origin | Licence | Commercial use |
| --- | --- | --- | --- | --- |
| Old word list, 5132 entries (not shipped) | `src/legacy/en-fr/vocab.json` | Mon Vocab (Lexique 4, Wiktionary, Tatoeba, FLELex), converted | CC BY-NC-SA 4.0 | **No** |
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

## The word list in the app
`src/data/words.ts` builds it from the app's own lessons: the new A1 course (original material,
proprietary, as declared in `content/source/`) and the word lists of the original A2 lessons
(licence still to be confirmed, see the table). It is much smaller than the old list and has no
pronunciation, example or extra notes. Saved Leitner cards hold their own text and are unchanged.

## The new A1 course
`content/source/Frenchie_A1_Original_Content_for_Claude.md`, supplied by the owner and declared
original. Have a proficient French speaker review it before public release, as it asks.

## New content
Every new file needs a recorded author and licence here before release. Do not copy textbooks,
commercial exercises or recordings. Publicly visible does not mean reusable.

Credit shown in the app: `src/brand/credits.tsx` (desktop sidebar and the learning-path screen).
