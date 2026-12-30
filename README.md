# NeoAmuz Zaban

Multilingual language-learning app by NeoAmuz. The first course is English → French, A1.

## Version

The official product version is maintained in `src/brand/version.json`.
Run `npm run check:version` to validate it against `package.json` and `package-lock.json`.

## Android build

Actions → **Build APK** → Run workflow. The workflow builds a versioned APK whose filename includes
the product version and the short Git commit SHA. The GitHub Actions artifact uses the same identity.

After the first successful build, download the `lockfile` artifact and commit its `package.json` and
`package-lock.json`. Later builds then install the same versions.

The debug APK is signed with a new key on each build, so it cannot update an installed copy.

## Checks (Node 22)

    npm ci
    npm run check:version
    npm run check:content
    node scripts/build-a1.mjs --check
    npm test
    npm run typecheck
    npm run lint

## Documentation

`docs/`: ARCHITECTURE, CONTENT-AUTHORING, MIGRATION, AI, BRAND, FUTURE, LICENSING, VERSIONING.

**Licensing:** non-commercial and unverified legacy course files have been removed. The active A1 course and replacement reference material are original NeoAmuz content. Separately licensed CC BY-SA verb and phrase datasets remain with attribution and share-alike terms. See `docs/LICENSING.md`.
