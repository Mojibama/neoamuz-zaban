# Brand

| Level | Name |
| --- | --- |
| Parent brand | NeoAmuz |
| This product (language learning) | NeoAmuz Zaban |

NeoAmuz Zaban is never the name of the parent. Trademark, domain and legal clearance of the names
has **not** been done.

Names live in `src/brand/brand.json`; the app and the Android build read them. Another NeoAmuz
product gets its own brand file and can reuse `src/platform/`.

## Logo (not yet supplied)
1. Save the approved file as `src/brand/logo.png` (or `.svg`, `.webp`). It then shows next to the name.
2. `python3 scripts/make-icons.py` (from a PNG) rewrites the Android launcher icons. Check the result.
3. Replace `public/favicon.svg` (now a plain square) for the web version.

Until then the icon is a plain navy shape with no mark, and no logo shows in the app.
No substitute logo has been drawn.

## Kept on purpose
| Kept | Why |
| --- | --- |
| Application ID `com.mojibama.premierspas` | A new ID is a different app to Android: no update in place, saved progress does not move, and a store listing is tied to the ID for good |
| Storage key `premiers-pas-progress` | Saved progress is found by it |
| `scripts/frenchie-*.test.mjs` | Internal file names the build uses |

The ID becomes permanent at first store publication, so decide on it before then.

## Colours
Tokens in `src/styles.css`: deep navy text, electric blue actions, purple and cyan accents. They
follow the written description of the logo and should be compared with the logo itself.
