import raw from "@/data/licensed/expressions-cc-by-sa-4.0.json";

export type Example = {
  target: string;
  pron: string;
  base: string;
};

export type Expression = {
  id: string;
  theme: string;
  target: string;
  pron: string;
  base: string;
  register: string;
  example: Example;
  literal: string;
  note: string;
  cue: string;
};

export type Theme = {
  id: string;
  number: number;
  title: string;
  summary: string;
  intro: string;
};

export const themes: Theme[] = raw.themes;
export const expressions: Expression[] = raw.expressions;

export function expressionsInTheme(themeId: string) {
  if (themeId === "all") return expressions;
  return expressions.filter((item) => item.theme === themeId);
}
