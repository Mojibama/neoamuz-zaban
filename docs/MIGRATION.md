# From the original course to the new format

Nothing in the original course has been removed or rewritten.

## Now
`learning-paths/en-fr/path.json` has `"contentSource": "legacy"`: learners see the original course.
New lessons can be added as drafts or published next to it and checked under Content preview.

## Publishing new material safely
1. Add it with `"status": "draft"`; learners do not see drafts. Do not list an id that is already
   released (`scripts/released-ids.json`).
2. `node scripts/validate-content.mjs` until it reports 0 errors.
3. Review each lesson under Content preview, and record its licence in `LICENSING.md`.
4. Mark approved lessons `"published"`.

## Switching (only after explicit approval)
1. List the published lessons in the path's `units`.
2. Set `"contentSource": "engine"`. Home and Roadmap show the new lessons.
3. Old progress stays under `paths["en-fr"]`; setting `"legacy"` again restores it on screen.
   New lessons start unfinished. Streak and Leitner cards carry over.

**Not ready yet:** switching also takes the original lessons, phrase book, verb tables, dictionary,
exams and review out of the menus. Keeping them beside the new lessons needs a small change first.

## Going back to the earlier data format
The untouched old data is in `premiers-pas-progress.backup-v1`. Work done after the update is only
in the new record, so going back to an older build loses it.

## Removing the old course (a later, separate step)
Delete `src/legacy/`, `src/data/`, the legacy routes (`path_.$nodeId`, `unit_`, `lessons*`, `exam_`,
`review`, `phrases`, `word_`, `verbs*`, `talk*`, `grammar`), `components/path-story.tsx`, `topic.tsx`,
`rich.tsx`, `quiz-runner.tsx`, and the legacy branches in `path.tsx`, `index.tsx`, `leitner.tsx`,
`practice.tsx`, `lib/swipe.ts`. Keep the old record fields in the progress model.

## Saved data
On first start of this version, version 1 data is copied to `premiers-pas-progress.backup-v1` and
moved into `paths["en-fr"]`. Unreadable data is moved to `premiers-pas-progress.unreadable`. Both
cases are never silently discarded; anything that cannot be moved is reported on screen.

Uninstalling the Android app deletes this storage, backups included.

## New A1 course
See `COURSE.md`. The original A1 roadmap is at `/classic` (Practice → Previous A1 course) and the
original lessons stay under Practice → Lessons.
