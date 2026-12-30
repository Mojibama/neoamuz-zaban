export type GrammarRow = { target: string; base: string; pron?: string; note?: string };
export type GrammarTable = { id: string; title: string; intro: string; rows: GrammarRow[] };

/** Concise original A1 grammar reference written for NeoAmuz Zaban. */
export const grammarTables: GrammarTable[] = [
  { id: "subject-pronouns", title: "Subject pronouns", intro: "A French subject pronoun normally appears before the verb. On is very common in everyday speech for we.", rows: [
    { target: "je", base: "I", note: "Becomes j' before a vowel: j'aime." }, { target: "tu", base: "you (one person, informal)" },
    { target: "il / elle", base: "he / she / it" }, { target: "on", base: "one / we", note: "Uses the same verb form as il and elle." },
    { target: "nous", base: "we" }, { target: "vous", base: "you (formal or plural)" }, { target: "ils / elles", base: "they" },
  ] },
  { id: "articles", title: "Articles and gender", intro: "Nouns have grammatical gender. Learn the article together with each noun.", rows: [
    { target: "un livre", base: "a book (masculine)" }, { target: "une table", base: "a table (feminine)" },
    { target: "le musée", base: "the museum (masculine)" }, { target: "la maison", base: "the house (feminine)" },
    { target: "l'hôtel", base: "the hotel (before a vowel)" }, { target: "les amis", base: "the friends (plural)" },
  ] },
  { id: "etre-avoir", title: "Être and avoir", intro: "These two high-frequency verbs are irregular. Memorise each person with its form.", rows: [
    { target: "je suis", base: "I am" }, { target: "tu es", base: "you are" }, { target: "il / elle est", base: "he / she is" },
    { target: "nous sommes", base: "we are" }, { target: "vous êtes", base: "you are" }, { target: "ils / elles sont", base: "they are" },
    { target: "j'ai", base: "I have" }, { target: "nous avons", base: "we have" },
  ] },
  { id: "er-verbs", title: "Regular -er verbs", intro: "Remove -er from the infinitive and add the present-tense ending. The final letters are often silent.", rows: [
    { target: "je parle", base: "I speak" }, { target: "tu parles", base: "you speak" }, { target: "il parle", base: "he speaks" },
    { target: "nous parlons", base: "we speak" }, { target: "vous parlez", base: "you speak" }, { target: "ils parlent", base: "they speak" },
  ] },
  { id: "negation", title: "Negation with ne…pas", intro: "In standard written French, ne and pas go around the conjugated verb. In informal speech, ne is often dropped.", rows: [
    { target: "Je ne parle pas.", base: "I do not speak." }, { target: "Il n'aime pas le café.", base: "He does not like coffee." },
    { target: "Nous ne sommes pas prêts.", base: "We are not ready." }, { target: "Je n'ai pas de voiture.", base: "I do not have a car.", note: "An indefinite article often changes to de after a negative expression." },
  ] },
  { id: "questions", title: "Asking questions", intro: "Use intonation, est-ce que, or inversion. Question words usually come at the beginning.", rows: [
    { target: "Tu viens ?", base: "Are you coming? (informal spoken question)" }, { target: "Est-ce que tu viens ?", base: "Are you coming?" },
    { target: "Où habites-tu ?", base: "Where do you live?" }, { target: "Quand est-ce qu'on part ?", base: "When are we leaving?" },
    { target: "Combien ça coûte ?", base: "How much does it cost?" }, { target: "Pourquoi ?", base: "Why?" },
  ] },
  { id: "prepositions", title: "Place and location", intro: "These short prepositions describe where something is. Learn them in a complete phrase.", rows: [
    { target: "sur la table", base: "on the table" }, { target: "sous la chaise", base: "under the chair" },
    { target: "dans le sac", base: "in the bag" }, { target: "devant la porte", base: "in front of the door" },
    { target: "à côté de l'école", base: "next to the school" }, { target: "près du parc", base: "near the park" },
  ] },
];
