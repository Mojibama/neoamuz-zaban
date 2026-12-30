/** A bundled course is visible only after its learning path explicitly selects the engine. */
export type ContentSource = "legacy" | "engine";
export const usesCourseEngine = (source: ContentSource | undefined): boolean => source === "engine";
