/**
 * Everything that depends on the language pair. The target language is the one being learned,
 * the base language is the one used to explain it.
 */
export const config = {
  target: {
    code: "fr-FR",
    name: "French",
    /** Placeholders in input boxes. */
    sampleWord: "bonjour",
    sample: "Bonjour, comment ça va ?",
    /** Names of the roadmap stops, written in the target language. */
    labels: { words: "Les mots", exercises: "Exercices", talk: "Conversation", read: "Lecture", check: "Bilan" },
  },
  base: { code: "en", name: "English", sampleWord: "hello" },
  videoSearch: "https://www.youtube.com/results?search_query=",
  /** Android package of the assistant app, opened directly inside the phone app. */
  chatApp: "com.openai.chatgpt",
  chat: "https://chatgpt.com/",
  /** Outside dictionaries offered on a word page. */
  dictionaries: (word: string): [string, string][] => {
    const q = encodeURIComponent(word);
    return [
      ["WordReference", `https://www.wordreference.com/fren/${q}`],
      ["Larousse", `https://www.larousse.fr/dictionnaires/francais/${q}`],
      ["Reverso examples", `https://context.reverso.net/translation/french-english/${q}`],
      ["Forvo (native audio)", `https://forvo.com/word/${q}/#fr`],
    ];
  },
};
