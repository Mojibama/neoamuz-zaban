# Prepared, not built

Nothing here sells, signs in, uploads or listens.

## Subscriptions (`src/platform/entitlements/`)
Screens ask `can(feature)`; plans are turned into entitlements in one place. Free today covers all
that exists. No prices or limits are decided.

Still to build: store billing and "restore purchases", account identity, and a server that verifies
receipts, tracks renewal, cancellation and expiry, and refuses paid API calls and paid downloads.
A check inside the app can be bypassed, and content shipped inside the APK cannot be protected.

## Sync (`src/platform/sync/`)
Envelope with schema version, learner and device ids and a server revision; a push based on an old
revision is refused and returns the server copy. Merge per path: union lessons, exercises and cards
by id, keep the best score, take the later record for a card's box. Keep a backup before merging
and leave local data untouched when sync fails.

Today progress is only on the device. **Uninstalling the app deletes it.**

## Speech (`src/platform/speech/`)
Only playback exists. Voices and quality differ between devices. Recognition and pronunciation
assessment are separate interfaces; neither playback nor a language model can grade pronunciation.
