import { brand, logoUrl } from "@/brand";

/** Logo (once supplied) with the product name and its parent brand. */
export function BrandLockup() {
  return (
    <span className="flex items-center gap-3">
      {logoUrl ? <img src={logoUrl} alt="" className="size-10 shrink-0 rounded-xl object-contain" /> : null}
      <span>
        <span className="block font-display text-xl text-ink">{brand.product.name}</span>
        <span className="block text-xs text-muted">{brand.parent.name}</span>
      </span>
    </span>
  );
}
