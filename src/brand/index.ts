/**
 * Names and logo, in one place. NeoAmuz is the parent brand; NeoAmuz Zaban is this product.
 * The Android build reads brand.json too. See docs/BRAND.md.
 */
import config from "./brand.json";

export const brand = config;

/** The approved logo, when `logo.png`, `logo.svg` or `logo.webp` is placed in this folder. */
const logos = import.meta.glob("./logo.{png,svg,webp}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
export const logoUrl: string | undefined = Object.values(logos)[0];
