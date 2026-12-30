/** Attribution the data licences require. See docs/LICENSING.md before changing it. */
export function Credits({ className }: { className?: string }) {
  return (
    <p className={`text-xs leading-5 text-muted ${className ?? ""}`}>
      Verb tables and phrases adapted from Learn French for Beginners by Avtar Singh, CC BY-SA 4.0. Dictionary pages load Wiktionary, CC BY-SA.
    </p>
  );
}
