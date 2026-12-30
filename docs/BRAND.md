# Brand

| Level | Name |
| --- | --- |
| Parent brand | NeoAmuz |
| This product (language learning) | NeoAmuz Zaban |

NeoAmuz Zaban is never the name of the parent. Trademark, domain and legal clearance of the names
has **not** been done.

Names live in `src/brand/brand.json`; the app and the Android build read them. Another NeoAmuz
product gets its own brand file and can reuse `src/platform/`.

## Logo

The approved NeoAmuz Zaban book-and-circuit logo is stored at `src/brand/logo.webp` is the approved source artwork. The web brand lockup discovers it automatically. `public/favicon.png` and the Android launcher icon set are generated from the same supplied artwork.
1. Keep `src/brand/logo.webp` as the approved source artwork.
2. Regenerate Android icons with `python3 scripts/make-icons.py`; the script reads the approved WebP artwork directly.
3. The web favicon uses `public/favicon.png`.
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
