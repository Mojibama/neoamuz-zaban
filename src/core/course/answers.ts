/** Compares a typed answer with the key. Accents count; capitals, punctuation and spacing do not. */
export const normalizeAnswer = (text: string) =>
  text.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,;:…"“”«»]/g, " ").replace(/\s+/g, " ").trim();

export const matchesKey = (given: string, key: string) => normalizeAnswer(given) !== "" && normalizeAnswer(given) === normalizeAnswer(key);
