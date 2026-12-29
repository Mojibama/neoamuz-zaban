/**
 * Writing systems, by ISO 15924 code. A language names its script and gets the text direction and
 * word spacing from here. For a script that is missing, add one row.
 */
type ScriptInfo = { name: string; dir: "ltr" | "rtl"; /** false: words are written without spaces. */ spaced: boolean };

const ltr = (name: string, spaced = true): ScriptInfo => ({ name, dir: "ltr", spaced });
const rtl = (name: string): ScriptInfo => ({ name, dir: "rtl", spaced: true });

export const SCRIPTS = {
  Latn: ltr("Latin"), Cyrl: ltr("Cyrillic"), Grek: ltr("Greek"), Armn: ltr("Armenian"), Geor: ltr("Georgian"),
  Arab: rtl("Arabic"), Hebr: rtl("Hebrew"), Syrc: rtl("Syriac"), Thaa: rtl("Thaana"), Nkoo: rtl("N'Ko"), Adlm: rtl("Adlam"),
  Deva: ltr("Devanagari"), Beng: ltr("Bengali"), Guru: ltr("Gurmukhi"), Gujr: ltr("Gujarati"), Orya: ltr("Odia"),
  Taml: ltr("Tamil"), Telu: ltr("Telugu"), Knda: ltr("Kannada"), Mlym: ltr("Malayalam"), Sinh: ltr("Sinhala"),
  Ethi: ltr("Ethiopic"),
  Thai: ltr("Thai", false), Laoo: ltr("Lao", false), Khmr: ltr("Khmer", false), Mymr: ltr("Myanmar", false), Tibt: ltr("Tibetan", false),
  Hans: ltr("Han (simplified)", false), Hant: ltr("Han (traditional)", false),
  Jpan: ltr("Japanese (Han and Kana)", false), Hira: ltr("Hiragana", false), Kana: ltr("Katakana", false),
  Hang: ltr("Hangul"), Kore: ltr("Korean (Hangul and Han)"),
} as const satisfies Record<string, ScriptInfo>;

export type Script = keyof typeof SCRIPTS;
