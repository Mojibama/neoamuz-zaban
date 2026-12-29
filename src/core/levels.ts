export const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Cefr = (typeof CEFR)[number];

/** How well someone knows a language; "native" only makes sense for the source language. */
export type Proficiency = Cefr | "native";

export const isCefr = (value: unknown): value is Cefr => CEFR.includes(value as Cefr);
