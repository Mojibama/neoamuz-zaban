# Legacy content retirement and A1 activation

The unverified legacy English-to-French course and roadmap have been removed from the commercial source tree. The active path `src/content/learning-paths/en-fr/path.json` now selects the original NeoAmuz A1 course in `src/courses/en-fr-a1.json` through the bundled course repository.

## Retired content

- `src/legacy/en-fr/vocab.json` (CC BY-NC-SA 4.0) was deleted.
- `src/legacy/en-fr/course.json` and `path.json` (no written licence on file) were deleted.
- The previous `src/legacy/en-fr/pronunciation.ts`, `src/data/dialogues.ts`, and `src/data/grammar.ts` were replaced with newly authored NeoAmuz materials.
- The searchable word list now uses only the original A1 course. Unverified A2 vocabulary was removed.

## Apply the source overlay

After copying the supplied overlay files over the repository, run `bash scripts/apply-commercial-cleanup.sh` from any directory. The script deletes the retired legacy data files and the old duplicate datasets; the permitted CC BY-SA datasets are already supplied under `src/data/licensed/`.

## Progress preservation

The storage key and progress schema remain unchanged. Legacy progress fields remain in the stored record for backward compatibility and are not deleted or silently remapped. The new course uses its separate `course` progress record. No old lesson or roadmap progress is claimed as equivalent to a new section.

## New course

See `COURSE.md` and `content/source/Frenchie_A1_Original_Content_for_Claude.md`. The active course contains 12 units and 48 sections. The old course pages that remain in the source tree use adapters over the new A1 content; they no longer load the removed legacy course JSON. The remaining CC BY-SA reference datasets were moved to `src/data/licensed/`, and language-pair configuration was moved to `src/config/language-pair.ts`.
