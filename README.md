# NeoAmuz Zaban

Multilingual language-learning app by NeoAmuz. The first course is English → French, A1.

## Android build
Actions → **Build APK** → Run workflow. The APK is the `neoamuz-zaban-apk` artifact.

After the first successful build, download the `lockfile` artifact and commit its `package.json` and
`package-lock.json`. Later builds then install the same versions.

The debug APK is signed with a new key on each build, so it cannot update an installed copy.

## Checks (Node 22, after `npm ci`)
    node scripts/validate-content.mjs
    node --test scripts/frenchie-core.test.mjs scripts/frenchie-extensibility.test.mjs scripts/neoamuz-architecture.test.mjs

## Documentation
`docs/`: ARCHITECTURE, CONTENT-AUTHORING, MIGRATION, AI, BRAND, FUTURE, LICENSING.

**Licensing:** the current word list is non-commercial (CC BY-NC-SA 4.0). See `docs/LICENSING.md`.
