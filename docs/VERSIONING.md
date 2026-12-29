# Versioning and Build Identity

## Authoritative product version

`src/brand/version.json` is the single source of truth for the product release version:

- `versionName`: user-facing Semantic Version (`MAJOR.MINOR.PATCH`).
- `androidVersionCode`: positive Android integer version, increased for every new Android release.

`package.json` and the root metadata in `package-lock.json` mirror `versionName`. Run
`npm run check:version` after changing version metadata; the check fails if these values drift.

## Semantic Versioning

- **MAJOR**: an incompatible change.
- **MINOR**: a backward-compatible feature addition.
- **PATCH**: a backward-compatible bug fix or maintenance release.

The initial baseline is `1.0.0`, with Android `versionCode` `1`.

## Android versionCode

Android `versionCode` is managed explicitly in `src/brand/version.json`. Increase it for each
new Android release. It is not automatically incremented for every debug build. The Android
workflow applies both version fields to the generated app module's Gradle `defaultConfig`.

## Build identity

Each GitHub Actions build records:

- `versionName`
- `androidVersionCode`
- full Git commit SHA
- short Git commit SHA (Build ID)
- UTC build timestamp

This metadata is written to `dist-mobile/build-info.json` before Capacitor sync, so it is
packaged as a web asset inside the APK.

The APK filename follows this pattern:

`NeoAmuz-Zaban-v<versionName>-<short-commit-sha>.apk`

The GitHub Actions artifact name includes the same version and Build ID.

## Release version versus build

A **product release version** identifies a release line, for example `1.0.0`.
A **build identity** identifies one exact build of that source revision. Multiple builds may share
the same product version while having different commit SHAs or timestamps.

## Branch policy

- `main`: stable releases.
- `develop`: ongoing development.

This policy is documented for future use. The versioning setup does not create or switch branches.
