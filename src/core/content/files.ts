/** Every content file in the app. New files are picked up by the build; nothing to register. */
export const contentFiles = import.meta.glob(
  [
    "../../content/concepts/**/*.json",
    "../../content/languages/**/*.json",
    "../../content/learning-paths/**/*.json",
    "../../content/demo/**/*.json",
  ],
  { eager: true, import: "default" },
) as Record<string, unknown>;
