export type GrammarRow = {
  target: string;
  base: string;
  pron?: string;
  note?: string;
};

export type GrammarTable = {
  id: string;
  title: string;
  intro: string;
  rows: GrammarRow[];
};

export const grammarTables: GrammarTable[] = [
  {
    id: "pronouns",
    title: "Subject pronouns",
    intro: "These sit in front of the verb. on is extremely common in speech for “we”.",
    rows: [
      { target: "je", base: "I", pron: "zhuh", note: "becomes j' before a vowel: j'aime" },
      { target: "tu", base: "you (one person, informal)", pron: "tew" },
      { target: "il", base: "he / it", pron: "eel" },
      { target: "elle", base: "she / it", pron: "el" },
      { target: "on", base: "one / we", pron: "ohN", note: "uses the il/elle verb form" },
      { target: "nous", base: "we", pron: "noo" },
      { target: "vous", base: "you (formal or plural)", pron: "voo" },
      { target: "ils", base: "they (masculine or mixed)", pron: "eel" },
      { target: "elles", base: "they (all feminine)", pron: "el" },
    ],
  },
  {
    id: "articles",
    title: "Articles",
    intro: "Every French noun has a gender. The article tells you which.",
    rows: [
      { target: "le café", base: "the coffee (masculine)", pron: "luh kah-fay" },
      { target: "la table", base: "the table (feminine)", pron: "lah tah-bluh" },
      { target: "l'école", base: "the school (before a vowel)", pron: "lay-kol" },
      { target: "les amis", base: "the friends (plural)", pron: "lay zah-mee" },
      { target: "un café", base: "a coffee", pron: "uhN kah-fay" },
      { target: "une table", base: "a table", pron: "ewn tah-bluh" },
      { target: "des amis", base: "some friends", pron: "day zah-mee" },
      { target: "du pain", base: "some bread (masculine mass)", pron: "dew paN" },
      { target: "de la soupe", base: "some soup", pron: "duh lah soop" },
      { target: "de l'eau", base: "some water", pron: "duh loh" },
    ],
  },
  {
    id: "negation",
    title: "Negation",
    intro: "Wrap the conjugated verb with ne … pas. ne becomes n' before a vowel.",
    rows: [
      { target: "Je ne sais pas.", base: "I don't know.", pron: "zhuh nuh seh pah" },
      { target: "Tu ne parles pas anglais ?", base: "You don't speak English?", pron: "tew nuh parl pah zahN-gleh" },
      { target: "Je n'ai pas de frère.", base: "I don't have a brother.", pron: "zhuh nay pah duh frair", note: "un/du becomes de after a negation" },
      { target: "Nous n'allons pas au marché.", base: "We aren't going to the market.", pron: "noo nah-lohN pah oh mar-shay" },
    ],
  },
  {
    id: "questions",
    title: "Questions",
    intro: "Est-ce que turns a statement into a yes/no question. These words ask for a detail.",
    rows: [
      { target: "Est-ce que… ?", base: "yes/no question", pron: "es-kuh", note: "Est-ce que tu viens ?" },
      { target: "où", base: "where", pron: "oo" },
      { target: "quand", base: "when", pron: "kahN" },
      { target: "pourquoi", base: "why", pron: "poor-kwah" },
      { target: "comment", base: "how", pron: "koh-mahN" },
      { target: "combien", base: "how much / how many", pron: "kohN-byaN" },
      { target: "qui", base: "who", pron: "kee" },
      { target: "que / qu'est-ce que", base: "what", pron: "kuh / kes-kuh" },
      { target: "quel, quelle", base: "which", pron: "kel" },
    ],
  },
  {
    id: "endings",
    title: "Present endings for -er verbs",
    intro: "parler, aimer, donner, trouver, passer, penser, demander, and manger share this pattern. je, tu, il, and ils sound the same.",
    rows: [
      { target: "je parle", base: "I speak", pron: "zhuh parl" },
      { target: "tu parles", base: "you speak", pron: "tew parl" },
      { target: "il / elle parle", base: "he / she speaks", pron: "eel / el parl" },
      { target: "nous parlons", base: "we speak", pron: "noo par-lohN" },
      { target: "vous parlez", base: "you speak", pron: "voo par-lay" },
      { target: "ils / elles parlent", base: "they speak", pron: "eel / el parl" },
    ],
  },
  {
    id: "near",
    title: "Going to & just did",
    intro: "Two patterns you can use before you learn the full past and future.",
    rows: [
      { target: "Je vais manger.", base: "I'm going to eat.", pron: "zhuh veh mahN-zhay", note: "aller + infinitive" },
      { target: "Nous allons partir.", base: "We are going to leave.", pron: "noo zah-lohN par-teer" },
      { target: "Je viens de manger.", base: "I just ate.", pron: "zhuh vyaN duh mahN-zhay", note: "venir de + infinitive" },
      { target: "Elle vient d'arriver.", base: "She has just arrived.", pron: "el vyaN dah-ree-vay" },
    ],
  },
  {
    id: "little",
    title: "Little words",
    intro: "Glue for real sentences. Worth memorising as a set.",
    rows: [
      { target: "oui / non", base: "yes / no", pron: "wee / nohN" },
      { target: "et / mais / ou", base: "and / but / or", pron: "ay / meh / oo" },
      { target: "très / un peu / beaucoup", base: "very / a little / a lot", pron: "treh / uhN puh / boh-koo" },
      { target: "ici / là", base: "here / there", pron: "ee-see / lah" },
      { target: "maintenant", base: "now", pron: "maN-tuh-nahN" },
      { target: "aujourd'hui / demain / hier", base: "today / tomorrow / yesterday", pron: "oh-zhoor-dwee / duh-maN / yair" },
    ],
  },
];
