# Better Auth 1.7.32 upgrade notes

This source tree targets `better-auth` `~1.7.32`.

## Application changes

- Generic OAuth now uses the standard social sign-in client API.
- The live-preview popup calls the server-side `signInSocial` API.
- The custom Gate identity account no longer supplies the legacy `issuer` field.
- The preview popup normalizes the public preview host into the `Host` header. The global `trustedProxyHeaders` option is intentionally not enabled.
- PKCE is explicitly enabled for the broker authorization flow.

## Required auth-broker coordination

Better Auth 1.7 changes the Generic OAuth callback path. Update the preview client's callback allowlist and each deployed app client's registered callback URI from:

`https://<preview-host>/api/auth/oauth2/callback/<providerId>`

to:

`https://<preview-host>/api/auth/callback/<providerId>`

The same applies to production app callback URLs. The broker must accept the new path before sign-in is tested.

The broker must also accept S256 PKCE code challenges. Do not set `pkce: false` unless a controlled integration test proves the broker rejects PKCE and the broker configuration cannot be corrected.

## Database

The stable Better Auth 1.7 schema is unchanged from 1.6; this upgrade does not add an auth SQL migration. Before deploying against an existing PostgreSQL database, check for ambiguous account keys:

```sql
SELECT "providerId", "accountId", count(*)
FROM "account"
GROUP BY 1, 2
HAVING count(*) > 1;
```

Resolve any returned rows before enabling the upgraded auth service. The local PGlite database should be checked as well if it contains existing auth accounts.

## Lockfile

`package.json` and the lockfile root dependency declaration target `~1.7.32`. The resolved package entries in `package-lock.json` still need to be regenerated with `npm install` in an environment that can reach the npm registry. Do this before running CI, `npm ci`, or committing the upgrade. The app build must not be treated as verified until the generated lockfile is checked in.
