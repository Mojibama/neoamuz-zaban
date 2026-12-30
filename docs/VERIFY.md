# Checking the project

## Without building
Node 22 and `zod` installed:

    npm run check:version
    node scripts/build-a1.mjs --check
    node --experimental-strip-types scripts/validate-content.mjs
    node --experimental-strip-types --test scripts/frenchie-core.test.mjs \
      scripts/frenchie-extensibility.test.mjs scripts/neoamuz-architecture.test.mjs \
      scripts/neoamuz-course.test.mjs

## Type check, lint and web development server
    npm install  # regenerate the Better Auth 1.7.32 lockfile when needed
    npm ci
    npm run typecheck
    npm run lint
    npm run dev        # http://localhost:8080 ; no environment variables are needed for the course

## Android
Run the "Build APK" workflow in GitHub Actions (Actions → Build APK → Run workflow). It needs no
secrets or environment variables and uploads `neoamuz-zaban-apk` (a debug build) and `lockfile`.
The workflow overwrites `src/routes/__root.tsx` and other files, so do not run its steps in your
working copy. To build on your own machine, run the same steps in a fresh clone with Java 21 and
the Android SDK (`ANDROID_HOME`).

`src/routeTree.gen.ts` is rewritten by the router plugin on the first build or dev run.
