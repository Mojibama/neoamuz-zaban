# Frenchie A1 — Original Course Content
**Version:** 1.1.0  
**Learning path:** English → French (`en-fr`)  
**CEFR target:** A1  
**Course language:** English explanations; French target-language content  
**Content ownership:** Original Frenchie material; proprietary  
**Intended use:** Source content for conversion into the Frenchie app's structured lesson format

---

## Instructions for implementation (Claude)

1. Treat this document as the canonical authored content for the English → French A1 path.
2. Do not rewrite, shorten, translate, or replace lesson content unless explicitly asked. Preserve French accents, punctuation, apostrophes, and capitalization.
3. Convert each lesson into the app's existing content schema. Use stable IDs:
   - Units: `a1-u01` … `a1-u12`
   - Lessons: `a1-u01-l01` … `a1-u12-l04`
4. Every French phrase or sentence marked **[PLAY]** should receive an individual text-to-speech control using `fr-FR`. TTS is for listening and repetition only; do not represent it as automatic pronunciation scoring.
5. Where a dialogue is marked **[PLAY ALL]**, provide a separate control to play the complete dialogue. Individual lines should also be playable.
6. Keep the learning direction explicit: English is the explanation/source language; French is the target language. Do not introduce a third language.
7. Preserve answer keys and explanations. Do not expose answers before the learner submits an exercise.
8. Keep progress path-aware. A learner's progress in `en-fr` must not be mixed with another language path.
9. Content is original Frenchie writing. Do not add copied textbook passages, third-party example sentences, proprietary word lists, illustrations, or audio recordings.
10. If the app schema cannot represent a field, preserve it in a metadata or notes field rather than silently dropping it.

## Content and licensing policy

All explanations, sample sentences, dialogues, prompts, and exercises in this file are newly written for Frenchie. The content is designated `origin: original`, `createdBy: Frenchie`, `license: proprietary`, `commercialUseAllowed: true`, `adaptedFrom: null`. Ordinary French vocabulary and grammatical facts are used as language-learning material; no third-party textbook lesson, exercise, dialogue, or proprietary vocabulary database is reproduced.

The legacy Mon Vocab dataset is excluded from this repository. Material carrying CC BY-NC-SA 4.0 is not suitable for commercial release without additional permission. Any future external asset must have a verified license and attribution record. This policy reduces copyright risk but is not a legal opinion or a guarantee against claims.

## Course design

The course uses communicative, situation-based learning. Grammar is introduced through meaning and use, not as isolated terminology. In each lesson, keep the learner sequence consistent: listen to and recognize French first, use it in a guided dialogue and short spoken response second, notice the written grammar pattern third, and complete reading or writing practice last. English/French comparisons focus on differences in how speakers express an intention. A structure in one language should not automatically be treated as an exact equivalent in the other.

The 12 units contain 48 core lessons. The course targets practical A1 functions: greetings, personal information, everyday routines, preferences, food, home, places, shopping, requests, and simple plans. Short review checkpoints are embedded at the end of each unit.

### Global audio behavior

- `audioLocale`: `fr-FR`
- `audioMode`: browser/device text-to-speech where available
- `audioPurpose`: listening and repetition
- `pronunciationAssessment`: `not_supported`
- Each French target phrase, sentence, and dialogue line is independently playable.
- Complete dialogues may additionally have a **Play conversation** control.
- If speech synthesis is unavailable, show the French text normally and do not claim audio played.

### Global lesson object metadata

```json
{
  "sourceLanguage": "en",
  "targetLanguage": "fr",
  "cefr": "A1",
  "createdBy": "Frenchie",
  "origin": "original",
  "license": "proprietary",
  "commercialUseAllowed": true,
  "adaptedFrom": null,
  "audioLocale": "fr-FR",
  "audioPurpose": "listening-and-repetition",
  "pronunciationAssessment": "not_supported"
}
```

---

## Unit curriculum map (Units 1–5)

The following structured map is part of the canonical authored course content. The build script overlays it onto the generated unit records.

```json
{
  "a1-u01": {
    "title": "First Contact — Premier contact",
    "outcome": "Greet someone, introduce yourself and another person, exchange names, ask how someone is, and give a simple detail about where you come from or live.",
    "review": "Have a six-to-eight-line first-meeting conversation with greetings, names, a Ça va ? exchange, and one origin or residence detail.",
    "curriculum": {
      "coreVerbs": [
        {
          "verb": "être",
          "focus": "identify yourself and others; say how someone is"
        },
        {
          "verb": "aller",
          "focus": "ask and answer Ça va ?"
        },
        {
          "verb": "s'appeler",
          "focus": "ask and say someone's name"
        }
      ],
      "supportingLinks": [
        {
          "core": "être",
          "verb": "saluer",
          "focus": "open and close a first encounter"
        },
        {
          "core": "aller",
          "verb": "venir",
          "focus": "say where someone comes from"
        },
        {
          "core": "s'appeler",
          "verb": "dire",
          "focus": "give a name or a short piece of information"
        }
      ],
      "mainLearningSequence": [
        "Listen and identify the Core verbs in short, meaningful phrases.",
        "Recognise how each Core verb changes the meaning of a simple sentence or question.",
        "Listen to and identify the useful expressions and short dialogue patterns.",
        "Listen to and recognise the four Basic New Words before reading their spelling.",
        "Practise the linked Supporting verbs and Advanced expressions in a new but familiar context.",
        "Combine Core and Supporting verbs, Basic and Advanced words in a short guided conversation."
      ],
      "grammar": {
        "basic": [
          "être in the present: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont; use it to identify yourself and others.",
          "s'appeler in useful present forms: je m'appelle, tu t'appelles, il/elle s'appelle; learn these first as complete spoken patterns.",
          "aller in the common questions Ça va ? and Comment allez-vous ?; recognise the link to aller before learning its full conjugation.",
          "Simple questions through intonation, comment and où; distinguish informal tu from polite or plural vous."
        ],
        "advanced": [
          "saluer: use bonjour, bonsoir, salut and au revoir appropriately in first encounters.",
          "dire: recognise dire in short expressions such as Je te dis…; do not require its full irregular conjugation yet.",
          "venir de + place and habiter à + city as useful chunks for origin and residence; detailed conjugation is deferred."
        ]
      },
      "newWords": {
        "basic": [
          {
            "fr": "bonjour",
            "en": "hello / good morning"
          },
          {
            "fr": "salut",
            "en": "hi / bye"
          },
          {
            "fr": "enchanté(e)",
            "en": "pleased to meet you"
          },
          {
            "fr": "au revoir",
            "en": "goodbye"
          }
        ],
        "advanced": [
          {
            "fr": "prénom",
            "en": "first name"
          },
          {
            "fr": "France",
            "en": "France"
          },
          {
            "fr": "ville",
            "en": "city"
          },
          {
            "fr": "ici",
            "en": "here"
          }
        ]
      },
      "aiPracticeScope": "Practise a first meeting: greet and say goodbye, exchange names, ask Ça va ?, and ask where someone comes from or lives. Use être, s'appeler and the common aller expressions; use saluer, dire, venir and habiter only in the expressions introduced in this unit. Ask one short question at a time and do not introduce future-unit grammar."
    }
  },
  "a1-u02": {
    "title": "Personal Information — Informations personnelles",
    "outcome": "Exchange basic personal information: age, languages, spelling of a name, and place of residence.",
    "review": "Give a short personal profile and ask another person for their age, languages, name spelling, and city.",
    "curriculum": {
      "coreVerbs": [
        {
          "verb": "avoir",
          "focus": "give age and talk about simple possessions"
        },
        {
          "verb": "parler",
          "focus": "say which languages someone speaks"
        },
        {
          "verb": "habiter",
          "focus": "say where someone lives"
        }
      ],
      "supportingLinks": [
        {
          "core": "avoir",
          "verb": "donner",
          "focus": "give a phone number or a simple detail"
        },
        {
          "core": "parler",
          "verb": "épeler",
          "focus": "spell a name"
        },
        {
          "core": "habiter",
          "verb": "venir",
          "focus": "say where someone comes from"
        }
      ],
      "mainLearningSequence": [
        "Listen and identify avoir, parler and habiter in short personal-information exchanges.",
        "Use Core verbs to ask and answer about age, languages and residence.",
        "Recognise the question and answer patterns used to request personal information.",
        "Listen to and recognise the four Basic New Words before reading their spelling.",
        "Practise donner, épeler and venir as Supporting verbs in short exchanges.",
        "Combine the information in a short profile and follow-up conversation."
      ],
      "grammar": {
        "basic": [
          "avoir in the present, including j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont.",
          "Age in French uses avoir: J'ai vingt ans; ask Quel âge as-tu ? / Vous avez quel âge ?",
          "parler and habiter as regular -ER patterns in useful first- and second-person forms; parler + language without an article; habiter à + city."
        ],
        "advanced": [
          "Giving numbers and contact details with donner; simple number sequences and phone-number rhythm.",
          "épeler: ask Comment ça s'écrit ? / Vous pouvez épeler ? and spell names letter by letter; venir de + place for origin."
        ]
      },
      "newWords": {
        "basic": [
          {
            "fr": "âge",
            "en": "age"
          },
          {
            "fr": "langue",
            "en": "language"
          },
          {
            "fr": "français",
            "en": "French"
          },
          {
            "fr": "adresse",
            "en": "address"
          }
        ],
        "advanced": [
          {
            "fr": "numéro",
            "en": "number"
          },
          {
            "fr": "téléphone",
            "en": "telephone"
          },
          {
            "fr": "lettre",
            "en": "letter"
          },
          {
            "fr": "pays",
            "en": "country"
          }
        ]
      },
      "aiPracticeScope": "Conduct a personal-information exchange using age, languages, spelling, residence and origin. Keep questions and answers short and recycle only grammar introduced in Units 1–2."
    }
  },
  "a1-u03": {
    "title": "Family & People — La famille et les personnes",
    "outcome": "Talk simply about family members and people, identify them, and describe a few basic characteristics.",
    "review": "Introduce two family members and describe who they are, what they are like, and one simple fact about their lives.",
    "curriculum": {
      "coreVerbs": [
        {
          "verb": "avoir",
          "focus": "talk about family relationships and age"
        },
        {
          "verb": "être",
          "focus": "identify and give a basic description"
        },
        {
          "verb": "s'appeler",
          "focus": "say and ask family members' names"
        }
      ],
      "supportingLinks": [
        {
          "core": "avoir",
          "verb": "ressembler",
          "focus": "say who someone looks like"
        },
        {
          "core": "être",
          "verb": "décrire",
          "focus": "give a short description"
        },
        {
          "core": "s'appeler",
          "verb": "vivre",
          "focus": "say with whom or where someone lives"
        }
      ],
      "mainLearningSequence": [
        "Listen and identify avoir, être and s'appeler in family introductions.",
        "Use Core verbs to give names, ages and family relationships.",
        "Recognise short expressions for identifying and describing people.",
        "Listen to and recognise the four Basic New Words before reading their spelling.",
        "Practise ressembler, décrire and vivre with familiar people and places.",
        "Introduce and describe two people in a short guided conversation."
      ],
      "grammar": {
        "basic": [
          "Recycle avoir for age and family relationships: J'ai une sœur; mon frère a vingt ans.",
          "Recycle être for identity and simple adjectives; adjective agreement in a small set of familiar examples.",
          "s'appeler for names; c'est / il est / elle est to identify and describe people."
        ],
        "advanced": [
          "décrire with a limited set of high-frequency adjectives and simple adjective agreement.",
          "ressembler à + person and vivre avec / à as memorised useful patterns; avoid introducing complex pronoun objects."
        ]
      },
      "newWords": {
        "basic": [
          {
            "fr": "famille",
            "en": "family"
          },
          {
            "fr": "mère",
            "en": "mother"
          },
          {
            "fr": "père",
            "en": "father"
          },
          {
            "fr": "frère",
            "en": "brother"
          }
        ],
        "advanced": [
          {
            "fr": "sœur",
            "en": "sister"
          },
          {
            "fr": "enfant",
            "en": "child"
          },
          {
            "fr": "grand(e)",
            "en": "tall / big"
          },
          {
            "fr": "sympa",
            "en": "nice / friendly"
          }
        ]
      },
      "aiPracticeScope": "Ask about a small fictional family, names, ages and simple descriptions. Use only the unit's family words and previously learned être, avoir and s'appeler patterns."
    }
  },
  "a1-u04": {
    "title": "Daily Life & Time — La vie quotidienne et l'heure",
    "outcome": "Describe a simple daily routine, ask about times, and talk about waking up, getting up, eating and sleeping.",
    "review": "Describe a simple day in sequence using at least three core routine verbs and one supporting verb, with a few time expressions.",
    "curriculum": {
      "coreVerbs": [
        {
          "verb": "se lever",
          "focus": "say when someone gets up"
        },
        {
          "verb": "se réveiller",
          "focus": "say when someone wakes up"
        },
        {
          "verb": "prendre",
          "focus": "talk about breakfast and common daily choices"
        }
      ],
      "supportingLinks": [
        {
          "core": "se lever",
          "verb": "commencer",
          "focus": "say when an activity or day starts"
        },
        {
          "core": "se réveiller",
          "verb": "dormir",
          "focus": "say how much or when someone sleeps"
        },
        {
          "core": "prendre",
          "verb": "manger",
          "focus": "talk about meals and food"
        }
      ],
      "mainLearningSequence": [
        "Listen and identify se lever, se réveiller and prendre in routine statements.",
        "Use Core verbs to describe waking up, getting up and breakfast.",
        "Recognise time expressions and the order of daily activities.",
        "Listen to and recognise the four Basic New Words before reading their spelling.",
        "Practise commencer, dormir and manger in a simple daily routine.",
        "Combine the verbs and time expressions to describe a typical day."
      ],
      "grammar": {
        "basic": [
          "Reflexive verbs in the present: je me réveille / je me lève; place the reflexive pronoun before the conjugated verb.",
          "Present forms of se lever and se réveiller in familiar persons; notice spelling changes in je me lève / nous nous levons.",
          "prendre in common forms: je prends, tu prends, il/elle prend, nous prenons, vous prenez, ils/elles prennent; time expressions à sept heures, le matin."
        ],
        "advanced": [
          "commencer à + infinitive or commencer + noun for a start time; note the c → ç spelling in nous commençons.",
          "dormir and manger in short routine chunks; distinguish dormir (sleep) from se coucher (go to bed), without expanding to a full reflexive-verb paradigm."
        ]
      },
      "newWords": {
        "basic": [
          {
            "fr": "matin",
            "en": "morning"
          },
          {
            "fr": "heure",
            "en": "time / hour"
          },
          {
            "fr": "petit-déjeuner",
            "en": "breakfast"
          },
          {
            "fr": "routine",
            "en": "routine"
          }
        ],
        "advanced": [
          {
            "fr": "déjeuner",
            "en": "lunch"
          },
          {
            "fr": "dîner",
            "en": "dinner"
          },
          {
            "fr": "tard",
            "en": "late"
          },
          {
            "fr": "tôt",
            "en": "early"
          }
        ]
      },
      "aiPracticeScope": "Guide the learner through a simple morning-to-evening routine. Ask about wake-up time, getting up, meals and sleep. Use present tense only; avoid adding future-unit vocabulary."
    }
  },
  "a1-u05": {
    "title": "Likes, Dislikes & Hobbies — Les goûts et les loisirs",
    "outcome": "Express likes, dislikes and preferences, and talk about a few hobbies and leisure activities.",
    "review": "Have a short conversation about two likes, one dislike, a preference and a leisure activity.",
    "curriculum": {
      "coreVerbs": [
        {
          "verb": "aimer",
          "focus": "say what someone likes"
        },
        {
          "verb": "préférer",
          "focus": "compare preferences and say what someone prefers"
        },
        {
          "verb": "faire",
          "focus": "talk about common activities and hobbies"
        }
      ],
      "supportingLinks": [
        {
          "core": "aimer",
          "verb": "adorer",
          "focus": "express a strong like"
        },
        {
          "core": "préférer",
          "verb": "détester",
          "focus": "express a strong dislike"
        },
        {
          "core": "faire",
          "verb": "jouer",
          "focus": "talk about playing a sport or game"
        }
      ],
      "mainLearningSequence": [
        "Listen and identify aimer, préférer and faire in conversations about free time.",
        "Use Core verbs to express likes, preferences and activities.",
        "Recognise common question and answer expressions about hobbies.",
        "Listen to and recognise the four Basic New Words before reading their spelling.",
        "Practise adorer, détester and jouer to express stronger opinions and name activities.",
        "Combine preferences and hobbies in a short conversation."
      ],
      "grammar": {
        "basic": [
          "aimer + noun or infinitive: J'aime la musique; J'aime lire; use the article with a noun.",
          "préférer in the present: je préfère, tu préfères, il/elle préfère, nous préférons, vous préférez, ils/elles préfèrent.",
          "faire in common activity expressions: faire du sport, faire de la musique; ask Qu'est-ce que tu fais ?"
        ],
        "advanced": [
          "adorer and détester follow the same basic pattern as aimer; place ne…pas around the conjugated verb when reviewing negation from Unit 5 only if already introduced in sequence.",
          "jouer à + sport/game and jouer de + instrument as fixed patterns; contrast jouer au football / jouer du piano."
        ]
      },
      "newWords": {
        "basic": [
          {
            "fr": "musique",
            "en": "music"
          },
          {
            "fr": "sport",
            "en": "sport"
          },
          {
            "fr": "cinéma",
            "en": "cinema"
          },
          {
            "fr": "loisir",
            "en": "hobby / leisure activity"
          }
        ],
        "advanced": [
          {
            "fr": "football",
            "en": "football"
          },
          {
            "fr": "piano",
            "en": "piano"
          },
          {
            "fr": "livre",
            "en": "book"
          },
          {
            "fr": "week-end",
            "en": "weekend"
          }
        ]
      },
      "aiPracticeScope": "Have a friendly conversation about hobbies and preferences. Ask what the learner likes, prefers, adores or dislikes, then ask one follow-up about an activity. Keep jouer à / jouer de examples simple."
    }
  }
}
```

---

# Unit 01 — First Contact — Premier contact
**Unit ID:** `a1-u01`
**Communicative outcome:** Greet someone, introduce yourself and another person, exchange names, ask how someone is, and give a simple detail about where you come from or live.

## Lesson 01 — Greetings and First Introductions
**ID:** `a1-u01-l01`

**Can-do goals**
- Recognize common greetings and choose an appropriate greeting.
- Greet someone and introduce yourself with a simple être sentence.
- Recognize saluer in common greeting expressions.

**Core language**
- **[PLAY]** Bonjour ! — Hello / Good morning!
- **[PLAY]** Salut ! — Hi / Bye!
- **[PLAY]** Bonsoir ! — Good evening!
- **[PLAY]** Au revoir ! — Goodbye!
- **[PLAY]** Je suis Alex. — I am Alex.
- **[PLAY]** Je suis Emma. — I am Emma.
- **[PLAY]** Enchanté ! — Pleased to meet you! (masculine speaker)
- **[PLAY]** Enchantée ! — Pleased to meet you! (feminine speaker)

**Mini-dialogue [PLAY ALL]**
- A: Bonjour !
- B: Bonjour !
- A: Je suis Alex. Enchanté !
- B: Je suis Emma. Enchantée !
- A: Au revoir, Emma !
- B: Au revoir, Alex !

**Meaning and use**
Use bonjour in most daytime first encounters and bonsoir in the evening. Salut is informal and can mean either hi or bye. Je suis gives a simple introduction with être. Enchanté(e) is a conventional response when meeting someone. The verb saluer is useful for describing the act of greeting, while the expressions above are the forms learners should use first.

**Practice**
1. Choose the appropriate daytime greeting: Bonjour / Bonsoir.
2. Complete: Je ______ Alex.
3. Choose the informal greeting: Bonjour / Salut.

**Answer key:** 1. Bonjour 2. suis 3. Salut

**Independent task:** Say hello, introduce yourself with Je suis…, say Enchanté(e), and say goodbye.

**Completion criteria**
- Recognize and use at least three common greetings.
- Introduce yourself with Je suis…
- Choose between a familiar and a more neutral greeting.

## Lesson 02 — Names: s'appeler and dire
**ID:** `a1-u01-l02`

**Can-do goals**
- Ask someone their name and give your own name.
- Recognize and use je m'appelle and tu t'appelles.
- Understand dire in the expression Je vous dis… / Je te dis… at a basic recognition level.

**Core language**
- **[PLAY]** Comment tu t'appelles ? — What's your name? (informal)
- **[PLAY]** Comment vous appelez-vous ? — What's your name? (polite)
- **[PLAY]** Je m'appelle Lina. — My name is Lina.
- **[PLAY]** Il s'appelle Paul. — His name is Paul.
- **[PLAY]** Elle s'appelle Emma. — Her name is Emma.
- **[PLAY]** Et toi ? — And you? (informal)
- **[PLAY]** Et vous ? — And you? (polite)
- **[PLAY]** Je te dis mon prénom. — I'll tell you my first name.

**Mini-dialogue [PLAY ALL]**
- A: Bonjour ! Comment tu t'appelles ?
- B: Je m'appelle Lina. Et toi ?
- A: Je m'appelle Paul.
- B: Enchantée, Paul !
- A: Enchanté, Lina !

**Meaning and use**
s'appeler is a pronominal verb. Learn the useful forms as complete sound patterns first: je m'appelle, tu t'appelles, il s'appelle and elle s'appelle. Dire means to say or tell; at this stage, recognise it in short expressions rather than learning its full conjugation. Use tu with friends and people you know; use vous for polite or plural address.

**Practice**
1. Complete: Je m'______ Lina.
2. Choose the informal question: Comment tu t'appelles ? / Comment vous appelez-vous ?
3. Complete: Elle s'______ Emma.

**Answer key:** 1. appelle 2. Comment tu t'appelles ? 3. appelle

**Independent task:** Ask a partner's name, answer with Je m'appelle…, and ask Et toi ?

**Completion criteria**
- Ask and answer a name question.
- Use je m'appelle and recognise il/elle s'appelle.
- Distinguish tu and vous in the model questions.

## Lesson 03 — Asking How Someone Is: aller
**ID:** `a1-u01-l03`

**Can-do goals**
- Recognize aller in the common expression Ça va ?
- Ask how someone is and give a short response.
- Continue a first-meeting conversation with a polite follow-up.

**Core language**
- **[PLAY]** Ça va ? — How are you? / Is it going well?
- **[PLAY]** Ça va bien, merci. — I'm well, thank you.
- **[PLAY]** Très bien, merci. — Very well, thank you.
- **[PLAY]** Comme ci, comme ça. — So-so.
- **[PLAY]** Ça ne va pas très bien. — I'm not doing very well.
- **[PLAY]** Et toi ? — And you?
- **[PLAY]** Et vous ? — And you? (polite)
- **[PLAY]** Comment allez-vous ? — How are you? (polite)

**Mini-dialogue [PLAY ALL]**
- A: Bonjour, Emma ! Ça va ?
- B: Ça va bien, merci. Et toi ?
- A: Très bien, merci !
- B: Enchantée de te rencontrer.
- A: Moi aussi !

**Meaning and use**
Ça va ? is one of the most common ways to ask how someone is. The expression comes from aller, but learn it first as a complete everyday phrase. Comment allez-vous ? is a more formal question. A short Ça va bien, merci is a natural answer; learners do not need the full conjugation of aller yet.

**Practice**
1. Choose a natural answer to Ça va ?: Ça va bien, merci / Je m'appelle Paul.
2. Complete the expression: Comment ______-vous ?
3. Match the question Ça va ? with its meaning: What's your name? / How are you?

**Answer key:** 1. Ça va bien, merci 2. allez 3. How are you?

**Independent task:** Ask two people Ça va ? and answer with two different short responses.

**Completion criteria**
- Recognize Ça va ? as a question about well-being.
- Give a short positive or neutral response.
- Recognize Comment allez-vous ? as the polite form.

## Lesson 04 — Where Are You From? First-Meeting Conversation
**ID:** `a1-u01-l04`

**Can-do goals**
- Say where you come from using venir de as a memorised expression.
- Say where you live using habiter à as a memorised expression.
- Combine greetings, names, well-being and one personal detail in a short conversation.

**Core language**
- **[PLAY]** Tu viens d'où ? — Where are you from? (informal)
- **[PLAY]** Je viens de France. — I come from France.
- **[PLAY]** Je viens d'Iran. — I come from Iran.
- **[PLAY]** Vous venez d'où ? — Where are you from? (polite)
- **[PLAY]** J'habite à Paris. — I live in Paris.
- **[PLAY]** J'habite ici. — I live here.
- **[PLAY]** Je te dis d'où je viens. — I'll tell you where I come from.
- **[PLAY]** Ravi(e) de vous rencontrer. — Pleased to meet you. (polite)

**Mini-dialogue [PLAY ALL]**
- A: Bonjour ! Comment vous appelez-vous ?
- B: Je m'appelle Sara. Et vous ?
- A: Je suis Marc. Enchanté. Vous venez d'où ?
- B: Je viens de France, mais j'habite à Lyon.
- A: Très bien. Ça va ?
- B: Ça va bien, merci !

**Meaning and use**
venir de + place gives a simple origin and habiter à + city gives a place of residence. Treat these as useful expressions for a first conversation; detailed conjugation of venir and habiter belongs to later learning. The purpose here is to understand and use the phrases in context, not to memorise every verb form.

**Practice**
1. Complete: Je viens ______ France.
2. Choose the sentence that tells where someone lives: J'habite à Lyon / Je m'appelle Lyon.
3. Complete: Vous ______ d'où ?

**Answer key:** 1. de 2. J'habite à Lyon 3. venez

**Independent task:** Have a short first-meeting conversation. Greet someone, exchange names, ask Ça va ?, and ask where they come from or live.

**Completion criteria**
- Exchange greetings and names.
- Ask and answer Ça va ?
- Give one simple origin or residence detail.
- Complete a short first-meeting conversation using at least three Core verbs.

**Unit review:** Have a six-to-eight-line first-meeting conversation. Include a greeting, your name, the other person's name, a Ça va ? exchange, and one detail about origin or residence.
# Unit 02 — Me and My Things — Moi et mes affaires
**Unit ID:** `a1-u02`
**Communicative outcome:** Talk about age, family and familiar possessions using avoir, numbers and basic noun gender.

## Lesson 01 — Avoir: The Verb 'To Have'
**ID:** `a1-u02-l01`

**Can-do goals**
- Recognize avoir in common spoken sentences.
- Use the six present-tense forms of avoir with familiar nouns.

**Core language**
- **[PLAY]** J'ai un livre. — I have a book.
- **[PLAY]** Tu as un frère. — You have a brother.
- **[PLAY]** Il a un téléphone. — He has a phone.
- **[PLAY]** Elle a une sœur. — She has a sister.
- **[PLAY]** Nous avons une maison. — We have a house.
- **[PLAY]** Vous avez un stylo. — You have a pen.
- **[PLAY]** Ils ont des amis. — They have friends.

**Mini-dialogue [PLAY ALL]**
- A: Tu as un stylo ?
- B: Oui, j'ai un stylo.
- A: Et ta sœur, elle a un stylo ?
- B: Non, elle a un crayon.

**Meaning and use**
Avoir is irregular: j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. Je becomes j' before the vowel in ai.

**Practice**
1. Complete: J'______ un livre.
2. Complete: Vous ______ une voiture.
3. Complete: Ils ______ deux amis.

**Answer key:** 1. ai 2. avez 3. ont

**Independent task:** Say three things you have and ask another person Tu as ... ?

**Completion criteria**
- Recognize avoir in common spoken sentences.
- Use the six present-tense forms of avoir with familiar nouns.

## Lesson 02 — Age and Numbers
**ID:** `a1-u02-l02`

**Can-do goals**
- Understand numbers from 0 to 20 by listening.
- Ask and give age using avoir.
- Say a simple number or age clearly.

**Core language**
- **[PLAY]** Quel âge as-tu ? — How old are you? (informal)
- **[PLAY]** Vous avez quel âge ? — How old are you? (polite)
- **[PLAY]** J'ai vingt ans. — I am twenty years old.
- **[PLAY]** J'ai dix-huit ans. — I am eighteen years old.
- **[PLAY]** zéro, un, deux, trois, quatre, cinq — zero, one, two, three, four, five
- **[PLAY]** six, sept, huit, neuf, dix — six, seven, eight, nine, ten
- **[PLAY]** onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt — eleven to twenty

**Mini-dialogue [PLAY ALL]**
- A: Quel âge as-tu ?
- B: J'ai dix-neuf ans. Et toi ?
- A: J'ai vingt ans.

**Meaning and use**
French uses avoir for age: J'ai vingt ans. Do not use être to give your age. Learn numbers by sound first, then connect them to their written forms.

**Practice**
1. Complete: J'______ vingt ans.
2. Translate: “How old are you?” (informal)
3. Write 14 in French.

**Answer key:** 1. ai 2. Quel âge as-tu ? 3. quatorze

**Independent task:** Ask and answer about age using real or fictional ages. Say five numbers in random order.

**Completion criteria**
- Understand numbers from 0 to 20 by listening.
- Ask and give age using avoir.
- Say a simple number or age clearly.

## Lesson 03 — Noun Gender and Un / Une
**ID:** `a1-u02-l03`

**Can-do goals**
- Recognize that French nouns have grammatical gender.
- Choose un or une with familiar singular nouns.
- Learn each new noun together with its article.

**Core language**
- **[PLAY]** un livre — a book (masculine)
- **[PLAY]** une table — a table (feminine)
- **[PLAY]** un stylo — a pen (masculine)
- **[PLAY]** une chaise — a chair (feminine)
- **[PLAY]** un ami — a male friend
- **[PLAY]** une amie — a female friend
- **[PLAY]** C'est une maison. — It is a house.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce que c'est ?
- B: C'est un livre.
- A: Et ça ?
- B: C'est une chaise.

**Meaning and use**
French nouns are masculine or feminine. Use un with masculine singular nouns and une with feminine singular nouns. Gender is grammatical; memorize the article with the noun: un livre, une table.

**Practice**
1. Choose: `un` / `une` table.
2. Choose: `un` / `une` livre.
3. Complete: C'est ______ chaise.

**Answer key:** 1. une 2. un 3. une

**Independent task:** Listen to six noun-and-article pairs. Repeat each pair as one unit, then identify the correct article.

**Completion criteria**
- Recognize that French nouns have grammatical gender.
- Choose un or une with familiar singular nouns.
- Learn each new noun together with its article.

## Lesson 04 — Family and Things I Have
**ID:** `a1-u02-l04`

**Can-do goals**
- Name close family members and common personal objects.
- Use avoir to say what someone has.
- Combine age, family and possessions in short statements.

**Core language**
- **[PLAY]** J'ai un frère. — I have a brother.
- **[PLAY]** J'ai une sœur. — I have a sister.
- **[PLAY]** Elle a deux enfants. — She has two children.
- **[PLAY]** Nous avons un appartement. — We have an apartment.
- **[PLAY]** Tu as un sac ? — Do you have a bag?
- **[PLAY]** J'ai un téléphone et une clé. — I have a phone and a key.
- **[PLAY]** Il a vingt ans. — He is twenty years old.

**Mini-dialogue [PLAY ALL]**
- A: Tu as des frères et sœurs ?
- B: Oui, j'ai un frère et une sœur.
- A: Ton frère a quel âge ?
- B: Il a vingt-deux ans.

**Meaning and use**
Use avoir for possessions, family relationships and age. In an affirmative sentence, keep the article: J'ai un livre. Combine known patterns without adding more complex possessive forms yet.

**Practice**
1. Complete: Elle ______ une sœur.
2. Translate: “I have a book.”
3. Complete: Nous ______ deux enfants.

**Answer key:** 1. a 2. J'ai un livre. 3. avons

**Independent task:** Give a four-sentence profile about a fictional person: age, family and two possessions.

**Completion criteria**
- Name close family members and common personal objects.
- Use avoir to say what someone has.
- Combine age, family and possessions in short statements.

**Unit review:** Give a short profile with age, one family detail and two things you have.

# Unit 03 — Things Around Me — Autour de moi
**Unit ID:** `a1-u03`
**Communicative outcome:** Identify familiar objects and distinguish indefinite and definite articles and singular/plural forms.

## Lesson 01 — Naming Objects: Un and Une
**ID:** `a1-u03-l01`

**Can-do goals**
- Identify familiar classroom and home objects by sound.
- Use un and une to introduce a singular object.
- Ask and answer what something is.

**Core language**
- **[PLAY]** C'est un livre. — It is a book.
- **[PLAY]** C'est une table. — It is a table.
- **[PLAY]** C'est un sac. — It is a bag.
- **[PLAY]** C'est une porte. — It is a door.
- **[PLAY]** Qu'est-ce que c'est ? — What is it?
- **[PLAY]** C'est un téléphone. — It is a phone.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce que c'est ?
- B: C'est un sac.
- A: Et ça ?
- B: C'est une porte.

**Meaning and use**
Use un/une to introduce a non-specific singular noun. Qu'est-ce que c'est ? asks what something is. C'est is followed by a singular noun phrase in these examples.

**Practice**
1. Choose: C'est `un` / `une` téléphone.
2. Complete: C'est ______ table.
3. Ask “What is it?”

**Answer key:** 1. un 2. une 3. Qu'est-ce que c'est ?

**Independent task:** Look around and name five objects aloud with un or une.

**Completion criteria**
- Identify familiar classroom and home objects by sound.
- Use un and une to introduce a singular object.
- Ask and answer what something is.

## Lesson 02 — Definite Articles: Le, La, L', Les
**ID:** `a1-u03-l02`

**Can-do goals**
- Recognize le, la, l' and les in spoken phrases.
- Choose the definite article according to noun gender and number.
- Distinguish a known object from a newly introduced one.

**Core language**
- **[PLAY]** le livre — the book (masculine)
- **[PLAY]** la table — the table (feminine)
- **[PLAY]** l'école — the school
- **[PLAY]** l'ami — the friend
- **[PLAY]** les livres — the books
- **[PLAY]** les tables — the tables
- **[PLAY]** Le livre est ici. — The book is here.

**Mini-dialogue [PLAY ALL]**
- A: Où est le livre ?
- B: Le livre est ici.
- A: Et la clé ?
- B: La clé est sur la table.

**Meaning and use**
Use le with masculine singular nouns, la with feminine singular nouns, l' before a vowel sound, and les with plural nouns. Learn article + noun together.

**Practice**
1. Complete: ______ école.
2. Choose: `le` / `la` chaise.
3. Choose: `les` / `la` livres.

**Answer key:** 1. L' 2. la 3. les

**Independent task:** Listen to noun phrases and identify the article before viewing the text. Make one sentence with each article form.

**Completion criteria**
- Recognize le, la, l' and les in spoken phrases.
- Choose the definite article according to noun gender and number.
- Distinguish a known object from a newly introduced one.

## Lesson 03 — Singular and Plural Nouns
**ID:** `a1-u03-l03`

**Can-do goals**
- Recognize singular and plural noun phrases.
- Use les and des with plural nouns.
- Understand common plural spelling and silent final -s.

**Core language**
- **[PLAY]** un livre — des livres — a book — some books
- **[PLAY]** une chaise — des chaises — a chair — some chairs
- **[PLAY]** le livre — les livres — the book — the books
- **[PLAY]** la table — les tables — the table — the tables
- **[PLAY]** un ami — des amis — a friend — some friends
- **[PLAY]** Les livres sont ici. — The books are here.

**Mini-dialogue [PLAY ALL]**
- A: Tu as un livre ?
- B: Oui, j'ai un livre et deux cahiers.
- A: Où sont les cahiers ?
- B: Les cahiers sont ici.

**Meaning and use**
Most French nouns form the plural by adding -s in writing; this final -s is usually silent. The plural indefinite article is des. Article and context often signal number.

**Practice**
1. Choose the correct plural: `des chaise` / `des chaises`.
2. Complete: ______ livres sont ici. (the)
3. Choose singular: `le livre` / `les livres`.

**Answer key:** 1. des chaises 2. Les 3. le livre

**Independent task:** Sort six spoken noun phrases into singular and plural groups. Say two plural objects you can see.

**Completion criteria**
- Recognize singular and plural noun phrases.
- Use les and des with plural nouns.
- Understand common plural spelling and silent final -s.

## Lesson 04 — Identifying and Describing Objects
**ID:** `a1-u03-l04`

**Can-do goals**
- Identify an object and say where it is.
- Combine articles, nouns and être in short descriptions.
- Use c'est and ce sont with familiar noun phrases.

**Core language**
- **[PLAY]** C'est la table. — It is the table.
- **[PLAY]** Ce sont les livres. — These are the books.
- **[PLAY]** Le sac est ici. — The bag is here.
- **[PLAY]** La clé est sur la table. — The key is on the table.
- **[PLAY]** Les cahiers sont dans le sac. — The notebooks are in the bag.
- **[PLAY]** Où est le téléphone ? — Where is the phone?

**Mini-dialogue [PLAY ALL]**
- A: Où est le téléphone ?
- B: Il est sur la table.
- A: Et les clés ?
- B: Elles sont dans le sac.

**Meaning and use**
Use c'est to identify one item and ce sont for plural items. Use est with a singular subject and sont with a plural subject. Recycle être from Unit 1.

**Practice**
1. Choose: `C'est` / `Ce sont` les livres.
2. Complete: Les cahiers ______ ici.
3. Translate: “The key is on the table.”

**Answer key:** 1. Ce sont 2. sont 3. La clé est sur la table.

**Independent task:** Describe the location of three objects. Include one singular and one plural sentence.

**Completion criteria**
- Identify an object and say where it is.
- Combine articles, nouns and être in short descriptions.
- Use c'est and ce sont with familiar noun phrases.

**Unit review:** Describe four objects using un/une and le/la/l'/les, including at least one plural noun.

# Unit 04 — Daily Actions — Les activités
**Unit ID:** `a1-u04`
**Communicative outcome:** Use common regular -ER verbs in the present tense to talk about everyday activities and interests.

## Lesson 01 — Regular -ER Verbs: Infinitive and Stem
**ID:** `a1-u04-l01`

**Can-do goals**
- Recognize common -ER infinitives by sound.
- Separate -er from the verb stem.
- Use common -ER verbs in short meaningful sentences.

**Core language**
- **[PLAY]** parler — to speak
- **[PLAY]** habiter — to live
- **[PLAY]** travailler — to work
- **[PLAY]** étudier — to study
- **[PLAY]** écouter — to listen
- **[PLAY]** regarder — to watch
- **[PLAY]** aimer — to like
- **[PLAY]** Je parle français. — I speak French.

**Mini-dialogue [PLAY ALL]**
- A: Tu parles français ?
- B: Oui, je parle un peu français.
- A: Tu étudies ici ?
- B: Oui, j'étudie le français.

**Meaning and use**
Many common French verbs end in -er. Remove -er to find the stem, then add an ending that matches the subject. Start with high-frequency verbs and meaningful sentences.

**Practice**
1. Remove -er from parler. What is the stem?
2. Complete: Je ______ français. (parler)
3. Choose the infinitive: `travaille` / `travailler`.

**Answer key:** 1. parl 2. parle 3. travailler

**Independent task:** Listen to the infinitives, then say one simple sentence with each of three verbs.

**Completion criteria**
- Recognize common -ER infinitives by sound.
- Separate -er from the verb stem.
- Use common -ER verbs in short meaningful sentences.

## Lesson 02 — Present Tense Endings of Regular -ER Verbs
**ID:** `a1-u04-l02`

**Can-do goals**
- Use the six regular -ER endings with familiar verbs.
- Recognize the silent -ent ending in ils/elles forms.
- Conjugate parler and travailler in short sentences.

**Core language**
- **[PLAY]** Je parle. — I speak.
- **[PLAY]** Tu parles. — You speak.
- **[PLAY]** Il parle. — He speaks.
- **[PLAY]** Nous parlons. — We speak.
- **[PLAY]** Vous parlez. — You speak (polite/plural).
- **[PLAY]** Ils parlent. — They speak.
- **[PLAY]** Elle travaille. — She works.
- **[PLAY]** Nous étudions. — We study.

**Mini-dialogue [PLAY ALL]**
- A: Vous travaillez ici ?
- B: Oui, nous travaillons ici.
- A: Et Paul ?
- B: Il travaille à Paris.

**Meaning and use**
Regular -ER endings are -e, -es, -e, -ons, -ez, -ent. Je parle, tu parles, il parle and ils parlent sound the same in standard pronunciation. The final -ent is silent; the subject pronoun matters.

**Practice**
1. Complete: Nous parl______ français.
2. Complete: Vous travaill______ ici.
3. Complete: Ils parl______ français.

**Answer key:** 1. parlons 2. travaillez 3. parlent

**Independent task:** Conjugate parler aloud with all six pronouns, then repeat with travailler.

**Completion criteria**
- Use the six regular -ER endings with familiar verbs.
- Recognize the silent -ent ending in ils/elles forms.
- Conjugate parler and travailler in short sentences.

## Lesson 03 — Talking About Daily Activities
**ID:** `a1-u04-l03`

**Can-do goals**
- Talk about common work, study and leisure activities.
- Use regular -ER verbs with a subject pronoun.
- Understand simple activity statements by listening.

**Core language**
- **[PLAY]** Je travaille le matin. — I work in the morning.
- **[PLAY]** Tu étudies le français. — You study French.
- **[PLAY]** Elle écoute de la musique. — She listens to music.
- **[PLAY]** Nous regardons un film. — We watch a film.
- **[PLAY]** Vous habitez ici ? — Do you live here?
- **[PLAY]** Ils jouent au football. — They play football.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce que tu fais le soir ?
- B: J'écoute de la musique et je regarde un film.
- A: Tu étudies aussi ?
- B: Oui, j'étudie le français.

**Meaning and use**
Build a basic sentence with subject + conjugated verb + complement. The verb ending changes with the subject. Begin with regular patterns such as parler, travailler, écouter and regarder.

**Practice**
1. Complete: Elle ______ de la musique. (écouter)
2. Translate: “We watch a film.”
3. Complete: Tu ______ le français. (étudier)

**Answer key:** 1. écoute 2. Nous regardons un film. 3. étudies

**Independent task:** Describe three activities you do during the day using regular -ER verbs.

**Completion criteria**
- Talk about common work, study and leisure activities.
- Use regular -ER verbs with a subject pronoun.
- Understand simple activity statements by listening.

## Lesson 04 — Questions and Conversation with -ER Verbs
**ID:** `a1-u04-l04`

**Can-do goals**
- Ask and answer simple questions about activities.
- Use short spoken question patterns.
- Combine several -ER verbs in a short conversation.

**Core language**
- **[PLAY]** Tu travailles ? — Do you work?
- **[PLAY]** Qu'est-ce que tu étudies ? — What do you study?
- **[PLAY]** Vous habitez où ? — Where do you live? (polite)
- **[PLAY]** J'écoute de la musique. — I listen to music.
- **[PLAY]** Je regarde la télévision. — I watch television.
- **[PLAY]** Nous parlons français. — We speak French.

**Mini-dialogue [PLAY ALL]**
- A: Tu travailles ou tu étudies ?
- B: J'étudie le français et je travaille le soir.
- A: Tu parles français au travail ?
- B: Un peu !

**Meaning and use**
Use short spoken patterns such as Tu travailles ? and Qu'est-ce que tu étudies ? Focus on understanding and responding with a complete short sentence. More complex question forms come later.

**Practice**
1. Answer: Qu'est-ce que tu étudies ?
2. Complete: Nous ______ français. (parler)
3. Choose: `Vous habitez` / `Vous habite` ici ?

**Answer key:** 1. J'étudie le français. 2. parlons 3. Vous habitez

**Independent task:** Have a short conversation about work, study and free time. Use at least four regular -ER verbs.

**Completion criteria**
- Ask and answer simple questions about activities.
- Use short spoken question patterns.
- Combine several -ER verbs in a short conversation.

**Unit review:** Describe a simple day with at least five -ER verbs and ask two questions about another person's activities.

# Unit 05 — Yes or No — Oui ou non
**Unit ID:** `a1-u05`
**Communicative outcome:** Make simple affirmative and negative statements and respond to basic questions using être, avoir and regular -ER verbs.

## Lesson 01 — Negation with Être
**ID:** `a1-u05-l01`

**Can-do goals**
- Recognize ne ... pas in simple spoken and written sentences.
- Make être statements negative.
- Answer a basic identity question with oui or non.

**Core language**
- **[PLAY]** Je suis étudiant. — I am a student.
- **[PLAY]** Je ne suis pas étudiant. — I am not a student.
- **[PLAY]** Tu es français ? — Are you French?
- **[PLAY]** Non, je ne suis pas français. — No, I am not French.
- **[PLAY]** Elle n'est pas ici. — She is not here.
- **[PLAY]** Nous ne sommes pas en classe. — We are not in class.

**Mini-dialogue [PLAY ALL]**
- A: Tu es professeur ?
- B: Non, je ne suis pas professeur.
- A: Tu es étudiant ?
- B: Oui, je suis étudiant.

**Meaning and use**
In standard written French, put ne before the conjugated verb and pas after it: subject + ne + être + pas. Before a vowel sound, ne becomes n': elle n'est pas. Informal speech often drops ne, but learn the complete form first.

**Practice**
1. Make negative: Je suis français.
2. Complete: Elle ______ est pas ici.
3. Complete: Nous ne ______ pas en classe.

**Answer key:** 1. Je ne suis pas français. 2. n' 3. sommes

**Independent task:** Say three positive facts about yourself, then make each one negative.

**Completion criteria**
- Recognize ne ... pas in simple spoken and written sentences.
- Make être statements negative.
- Answer a basic identity question with oui or non.

## Lesson 02 — Negation with Avoir
**ID:** `a1-u05-l02`

**Can-do goals**
- Make avoir statements negative.
- Use n' before ai and other vowel-starting forms.
- Use de/d' after pas with an indefinite article in basic possession sentences.

**Core language**
- **[PLAY]** J'ai un livre. — I have a book.
- **[PLAY]** Je n'ai pas de livre. — I do not have a book.
- **[PLAY]** Tu as une voiture ? — Do you have a car?
- **[PLAY]** Je n'ai pas de voiture. — I do not have a car.
- **[PLAY]** Elle n'a pas d'enfant. — She does not have a child.
- **[PLAY]** Nous n'avons pas de cours. — We do not have a class.

**Mini-dialogue [PLAY ALL]**
- A: Tu as un stylo ?
- B: Non, je n'ai pas de stylo.
- A: Tu as une clé ?
- B: Oui, j'ai une clé.

**Meaning and use**
Use ne ... pas around the conjugated form of avoir. Because ai begins with a vowel sound, write je n'ai pas. In basic negative possession, un/une/des usually changes to de/d' after pas: J'ai un livre → Je n'ai pas de livre.

**Practice**
1. Make negative: J'ai un livre.
2. Complete: Je n'ai pas ______ voiture.
3. Complete: Elle n'______ pas d'enfant.

**Answer key:** 1. Je n'ai pas de livre. 2. de 3. a

**Independent task:** Make two positive and two negative sentences about things a fictional person has.

**Completion criteria**
- Make avoir statements negative.
- Use n' before ai and other vowel-starting forms.
- Use de/d' after pas with an indefinite article in basic possession sentences.

## Lesson 03 — Negation with Regular -ER Verbs
**ID:** `a1-u05-l03`

**Can-do goals**
- Make regular -ER verb statements negative.
- Place ne ... pas around the conjugated verb.
- Understand the difference between positive and negative activity statements.

**Core language**
- **[PLAY]** Je parle français. — I speak French.
- **[PLAY]** Je ne parle pas français. — I do not speak French.
- **[PLAY]** Tu travailles le dimanche. — You work on Sunday.
- **[PLAY]** Tu ne travailles pas le dimanche. — You do not work on Sunday.
- **[PLAY]** Elle n'écoute pas la radio. — She does not listen to the radio.
- **[PLAY]** Nous ne regardons pas la télévision. — We do not watch television.

**Mini-dialogue [PLAY ALL]**
- A: Tu parles anglais ?
- B: Oui, je parle anglais, mais je ne parle pas allemand.
- A: Elle travaille le samedi ?
- B: Non, elle ne travaille pas le samedi.

**Meaning and use**
Keep the conjugated verb inside the negative frame: subject + ne/n' + verb + pas + complement. Use n' before a vowel sound or mute h: n'écoute pas. The verb ending still agrees with the subject.

**Practice**
1. Make negative: Je travaille le soir.
2. Complete: Il n'______ pas la radio. (écouter)
3. Complete: Nous ne ______ pas la télévision. (regarder)

**Answer key:** 1. Je ne travaille pas le soir. 2. écoute 3. regardons

**Independent task:** Describe three activities you do and three you do not do, using regular -ER verbs.

**Completion criteria**
- Make regular -ER verb statements negative.
- Place ne ... pas around the conjugated verb.
- Understand the difference between positive and negative activity statements.

## Lesson 04 — Positive and Negative Conversations
**ID:** `a1-u05-l04`

**Can-do goals**
- Combine affirmative and negative forms of être, avoir and regular -ER verbs.
- Ask and answer simple yes/no questions.
- Understand short exchanges with positive and negative information.

**Core language**
- **[PLAY]** Tu es étudiant ? — Are you a student?
- **[PLAY]** Oui, je suis étudiant. — Yes, I am a student.
- **[PLAY]** Tu as une voiture ? — Do you have a car?
- **[PLAY]** Non, je n'ai pas de voiture. — No, I do not have a car.
- **[PLAY]** Tu travailles le soir ? — Do you work in the evening?
- **[PLAY]** Non, je ne travaille pas le soir. — No, I do not work in the evening.
- **[PLAY]** Elle n'est pas ici. — She is not here.

**Mini-dialogue [PLAY ALL]**
- A: Tu es étudiant ?
- B: Oui, je suis étudiant.
- A: Tu as un ordinateur ?
- B: Non, je n'ai pas d'ordinateur.
- A: Tu travailles le week-end ?
- B: Non, je ne travaille pas le week-end.

**Meaning and use**
Choose the correct verb first, then place ne/n' ... pas around that conjugated verb. Reuse familiar affirmative and negative patterns. Listen for pas and the verb form to identify a negative answer. Do not introduce advanced negative forms such as ne ... jamais yet.

**Practice**
1. Make negative: Elle est ici.
2. Make negative: Il a un téléphone.
3. Make negative: Nous parlons français.

**Answer key:** 1. Elle n'est pas ici. 2. Il n'a pas de téléphone. 3. Nous ne parlons pas français.

**Independent task:** Hold a short interview about identity, possessions and activities. Use both positive and negative sentences.

**Completion criteria**
- Combine affirmative and negative forms of être, avoir and regular -ER verbs.
- Ask and answer simple yes/no questions.
- Understand short exchanges with positive and negative information.

**Unit review:** Create a short conversation with at least three affirmative and three negative sentences using être, avoir and regular -ER verbs.

# Unit 06 — Food & Drinks
**Unit ID:** `a1-u06`  
**Communicative outcome:** The learner can name common food and drinks, order simply, and ask for a price.

## Lesson 01 — Food and Drinks
**ID:** `a1-u06-l01`

**Can-do goals**
- Identify common foods and drinks.
- Say what you eat and drink.

**Core language**
- **[PLAY]** le pain — bread
- **[PLAY]** le fromage — cheese
- **[PLAY]** la salade — salad
- **[PLAY]** le poulet — chicken
- **[PLAY]** le poisson — fish
- **[PLAY]** les légumes — vegetables
- **[PLAY]** l'eau — water
- **[PLAY]** le café / le thé — coffee / tea
- **[PLAY]** Je mange du pain. — I eat some bread.
- **[PLAY]** Je bois de l'eau. — I drink water.

**Meaning and use**
French often uses partitive articles (**du, de la, de l', des**) to talk about an unspecified quantity of food or drink. The article depends on the noun. After a negative expression, the partitive often becomes **de/d'**: **Je ne bois pas de café.**

**Mini-dialogue [PLAY ALL]**
- A: Tu prends du café ?
- B: Non, je bois du thé.
- A: Tu manges du fromage ?
- B: Oui, j'aime beaucoup le fromage.

**Practice**
1. Complete: `Je bois ______ eau.`
2. Complete: `Je mange ______ pain.`
3. Make negative: `Je bois du café.`

**Answer key:** 1. de l' 2. du 3. Je ne bois pas de café.

**Independent task:** Describe a simple breakfast using four food or drink words.

**Completion criteria:** Names common foods and uses basic partitive forms in affirmative sentences.

## Lesson 02 — Ordering at a Café
**ID:** `a1-u06-l02`

**Can-do goals**
- Order a drink or snack.
- Use a polite request.
- Understand a basic café interaction.

**Core language**
- **[PLAY]** Je voudrais un café, s'il vous plaît. — I'd like a coffee, please.
- **[PLAY]** Un thé, s'il vous plaît. — A tea, please.
- **[PLAY]** Vous désirez ? — What would you like?
- **[PLAY]** Sur place ou à emporter ? — For here or to take away?
- **[PLAY]** Sur place. — For here.
- **[PLAY]** À emporter. — To take away.
- **[PLAY]** C'est tout, merci. — That's all, thank you.

**Meaning and use**
**Je voudrais** is a polite way to say “I would like.” It is more courteous than simply naming an item. In a café, staff may ask **Vous désirez ?** or **Sur place ou à emporter ?**

**Mini-dialogue [PLAY ALL]**
- Serveur: Bonjour, vous désirez ?
- Client: Je voudrais un thé et un croissant, s'il vous plaît.
- Serveur: Sur place ou à emporter ?
- Client: Sur place, merci.

**Practice**
1. Which is more polite: `Je voudrais un café` or `Café`?
2. What does `à emporter` mean?
3. Complete: `Je voudrais un thé, s'il vous ______.`

**Answer key:** 1. Je voudrais un café. 2. to take away 3. plaît.

**Independent task:** Write a café order with two items and specify for here or takeaway.

**Completion criteria:** Makes a polite order and understands the two service options.

## Lesson 03 — At a Restaurant
**ID:** `a1-u06-l03`

**Can-do goals**
- Ask for a table and order a simple meal.
- Ask for the menu.
- Request the bill.

**Core language**
- **[PLAY]** Une table pour deux, s'il vous plaît. — A table for two, please.
- **[PLAY]** La carte, s'il vous plaît. — The menu, please.
- **[PLAY]** Comme entrée… — For a starter…
- **[PLAY]** Comme plat… — For the main course…
- **[PLAY]** En dessert… — For dessert…
- **[PLAY]** L'addition, s'il vous plaît. — The bill, please.
- **[PLAY]** C'était très bon. — It was very good.

**Meaning and use**
A restaurant meal may be organized as **entrée**, **plat**, and **dessert**. In French restaurant vocabulary, **entrée** usually means starter, not the English “main entrée.” **L'addition** is the bill.

**Mini-dialogue [PLAY ALL]**
- Client: Bonsoir. Une table pour deux, s'il vous plaît.
- Serveuse: Bien sûr. Voici la carte.
- Client: Comme plat, je voudrais le poulet.
- Serveuse: Très bien.
- Client: L'addition, s'il vous plaît.

**Practice**
1. Translate: “A table for two, please.”
2. In a French menu, does `entrée` usually mean starter or main course?
3. What do you say to ask for the bill?

**Answer key:** 1. Une table pour deux, s'il vous plaît. 2. starter 3. L'addition, s'il vous plaît.

**Independent task:** Create a four-line restaurant exchange from arrival to ordering.

**Completion criteria:** Uses polite restaurant expressions and understands basic meal vocabulary.

## Lesson 04 — Quantities and Preferences
**ID:** `a1-u06-l04`

**Can-do goals**
- Ask for a quantity.
- Say what you want more or less of.
- Mention a simple food preference.

**Core language**
- **[PLAY]** un kilo de pommes — a kilo of apples
- **[PLAY]** un litre d'eau — a litre of water
- **[PLAY]** un peu de sucre — a little sugar
- **[PLAY]** beaucoup de lait — a lot of milk
- **[PLAY]** sans sucre — without sugar
- **[PLAY]** avec du lait — with milk
- **[PLAY]** Je suis végétarien. / Je suis végétarienne. — I'm vegetarian.

**Meaning and use**
After a quantity expression such as **un kilo**, **un peu**, or **beaucoup**, use **de/d'**: **un kilo de pommes**, **beaucoup d'eau**. **Avec** and **sans** are useful for simple preferences and requests.

**Mini-dialogue [PLAY ALL]**
- A: Vous prenez du sucre ?
- B: Non, merci. Un café sans sucre.
- A: Et du lait ?
- B: Un peu de lait, s'il vous plaît.

**Practice**
1. Complete: `un kilo ______ tomates`
2. Complete: `beaucoup ______ eau`
3. Translate: “without sugar”.

**Answer key:** 1. de 2. d' 3. sans sucre.

**Independent task:** Make three food or drink requests using a quantity, `avec`, or `sans`.

**Unit review:** Role-play ordering a drink, a meal, and asking for the bill.

---

# Unit 07 — Home & Living
**Unit ID:** `a1-u07`  
**Communicative outcome:** The learner can describe a home, name common rooms and objects, and say where things are.

## Lesson 01 — Rooms in a Home
**ID:** `a1-u07-l01`

**Can-do goals**
- Name common rooms.
- Describe the type of home you live in.

**Core language**
- **[PLAY]** la maison — house / home
- **[PLAY]** l'appartement — apartment
- **[PLAY]** la cuisine — kitchen
- **[PLAY]** le salon — living room
- **[PLAY]** la chambre — bedroom
- **[PLAY]** la salle de bains — bathroom
- **[PLAY]** le jardin — garden
- **[PLAY]** J'habite dans un appartement. — I live in an apartment.

**Meaning and use**
Use **habiter** or **vivre** to talk about where you live. **Dans** means “in/inside” and is used for a home or building: **dans un appartement**. **À** is used with a town or city: **à Paris**.

**Mini-dialogue [PLAY ALL]**
- A: Tu habites dans une maison ?
- B: Non, j'habite dans un appartement.
- A: Il y a combien de chambres ?
- B: Il y a deux chambres.

**Practice**
1. Complete: `J'habite ______ un appartement.`
2. Which means bedroom: `la chambre` / `la cuisine`?
3. Translate: “I live in a house.”

**Answer key:** 1. dans 2. la chambre 3. J'habite dans une maison.

**Independent task:** Describe your home in three short sentences.

**Completion criteria:** Names at least four rooms and says what kind of home someone lives in.

## Lesson 02 — Furniture and Objects
**ID:** `a1-u07-l02`

**Can-do goals**
- Name familiar furniture and household objects.
- Say what is in a room.

**Core language**
- **[PLAY]** une table — a table
- **[PLAY]** une chaise — a chair
- **[PLAY]** un lit — a bed
- **[PLAY]** un canapé — a sofa
- **[PLAY]** une porte — a door
- **[PLAY]** une fenêtre — a window
- **[PLAY]** une lampe — a lamp
- **[PLAY]** Il y a une table. — There is a table.

**Meaning and use**
French uses **il y a** for both “there is” and “there are.” The expression does not change for singular and plural: **Il y a une chaise. / Il y a trois chaises.** This differs from English, which changes the verb.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce qu'il y a dans le salon ?
- B: Il y a un canapé, une table et deux lampes.
- A: Il y a une télévision ?
- B: Oui, près de la fenêtre.

**Practice**
1. Translate: “There are two chairs.”
2. Complete: `Il y ______ un lit.`
3. What does `une fenêtre` mean?

**Answer key:** 1. Il y a deux chaises. 2. a 3. a window.

**Independent task:** Describe one room and list five objects in it.

**Completion criteria:** Uses `il y a` with singular and plural nouns.

## Lesson 03 — Where Things Are
**ID:** `a1-u07-l03`

**Can-do goals**
- Say where an object is.
- Understand simple location prepositions.

**Core language**
- **[PLAY]** sur — on
- **[PLAY]** sous — under
- **[PLAY]** dans — in
- **[PLAY]** devant — in front of
- **[PLAY]** derrière — behind
- **[PLAY]** à côté de — next to
- **[PLAY]** Le livre est sur la table. — The book is on the table.
- **[PLAY]** Les clés sont dans le sac. — The keys are in the bag.

**Meaning and use**
Use **être** to locate a specific object: **Le livre est sur la table.** The preposition **à côté de** is followed by the relevant noun phrase. In everyday speech, location descriptions often combine **il y a** and a preposition.

**Mini-dialogue [PLAY ALL]**
- A: Où sont les clés ?
- B: Elles sont sur la table.
- A: Et le téléphone ?
- B: Il est dans le sac.

**Practice**
1. Complete: `Le chat est ______ la table.` (under)
2. Translate: “The book is in the bag.”
3. Choose: `Les clés est` / `Les clés sont`.

**Answer key:** 1. sous 2. Le livre est dans le sac. 3. Les clés sont.

**Independent task:** Write four sentences locating objects in a room.

**Completion criteria:** Uses être and common prepositions to locate objects.

## Lesson 04 — Describing Your Home
**ID:** `a1-u07-l04`

**Can-do goals**
- Describe a home with simple adjectives.
- Say what you like about a home.

**Core language**
- **[PLAY]** grand / grande — big
- **[PLAY]** petit / petite — small
- **[PLAY]** lumineux / lumineuse — bright
- **[PLAY]** calme — quiet
- **[PLAY]** moderne — modern
- **[PLAY]** confortable — comfortable
- **[PLAY]** Mon appartement est petit mais confortable. — My apartment is small but comfortable.
- **[PLAY]** J'aime ma cuisine. — I like my kitchen.

**Meaning and use**
Adjectives usually agree with the noun they describe. Their position varies: many common descriptive adjectives follow the noun, while some frequent short adjectives come before it. At A1, learn each adjective in a useful phrase rather than relying on one universal word-order rule.

**Mini-dialogue [PLAY ALL]**
- A: Comment est ta maison ?
- B: Elle est petite, calme et lumineuse.
- A: Tu l'aimes ?
- B: Oui, elle est très confortable.

**Practice**
1. Feminine form of `lumineux`: ______.
2. Complete: `Ma chambre est ______.` (small)
3. Translate: “My apartment is modern.”

**Answer key:** 1. lumineuse 2. petite 3. Mon appartement est moderne.

**Independent task:** Write a short description of an imaginary apartment using four adjectives.

**Unit review:** Describe a home, its rooms, its furniture, and where two objects are located.

---

# Unit 08 — City & Directions
**Unit ID:** `a1-u08`  
**Communicative outcome:** The learner can name common places in a town, ask where something is, and understand simple directions.

## Lesson 01 — Places in Town
**ID:** `a1-u08-l01`

**Can-do goals**
- Name common places in a town.
- Say where you are going.

**Core language**
- **[PLAY]** la gare — train station
- **[PLAY]** l'école — school
- **[PLAY]** la banque — bank
- **[PLAY]** la pharmacie — pharmacy
- **[PLAY]** le supermarché — supermarket
- **[PLAY]** le restaurant — restaurant
- **[PLAY]** le parc — park
- **[PLAY]** Je vais à la gare. — I'm going to the station.

**Meaning and use**
Use **aller à** to say you are going to a place. The preposition contracts with articles: **à + le = au**, **à + les = aux**. Before a feminine noun or a vowel sound, use **à la** or **à l'**.

**Mini-dialogue [PLAY ALL]**
- A: Où vas-tu ?
- B: Je vais à la pharmacie.
- A: Et après ?
- B: Je vais au supermarché.

**Practice**
1. Complete: `Je vais ______ cinéma.` (masculine noun with le)
2. Complete: `Je vais ______ banque.`
3. Complete: `Je vais ______ école.`

**Answer key:** 1. au 2. à la 3. à l'.

**Independent task:** Say where you go on three different days.

**Completion criteria:** Names common town places and uses basic `à` contractions.

## Lesson 02 — Asking Where a Place Is
**ID:** `a1-u08-l02`

**Can-do goals**
- Ask where a place is.
- Understand simple location answers.

**Core language**
- **[PLAY]** Où est la gare ? — Where is the station?
- **[PLAY]** C'est près d'ici. — It's near here.
- **[PLAY]** C'est loin. — It's far.
- **[PLAY]** C'est à gauche. — It's on the left.
- **[PLAY]** C'est à droite. — It's on the right.
- **[PLAY]** tout droit — straight ahead
- **[PLAY]** au coin de la rue — at the street corner

**Meaning and use**
**Où est… ?** asks for a location. A short answer can begin with **C'est…**. **Près de** and **loin de** describe distance; **à gauche** and **à droite** describe direction.

**Mini-dialogue [PLAY ALL]**
- A: Excusez-moi, où est la gare ?
- B: Allez tout droit. C'est à gauche.
- A: C'est loin ?
- B: Non, c'est près d'ici.

**Practice**
1. Translate: “Where is the pharmacy?”
2. What does `tout droit` mean?
3. Complete: `C'est à ______.` (right)

**Answer key:** 1. Où est la pharmacie ? 2. straight ahead 3. droite.

**Independent task:** Ask for directions to two places and write a short answer for each.

**Completion criteria:** Asks where a place is and understands basic direction vocabulary.

## Lesson 03 — Giving Simple Directions
**ID:** `a1-u08-l03`

**Can-do goals**
- Give a short route using simple instructions.
- Recognize common imperative forms.

**Core language**
- **[PLAY]** Allez tout droit. — Go straight ahead. (polite/plural)
- **[PLAY]** Tournez à gauche. — Turn left. (polite/plural)
- **[PLAY]** Tournez à droite. — Turn right. (polite/plural)
- **[PLAY]** Traversez la rue. — Cross the street.
- **[PLAY]** Continuez jusqu'au feu. — Continue to the traffic light.
- **[PLAY]** Prenez la première rue. — Take the first street.

**Meaning and use**
These are polite/plural commands using **vous** forms. The imperative is used to give instructions. For a polite stranger, use **Allez**, **Tournez**, and **Prenez** rather than informal commands.

**Mini-dialogue [PLAY ALL]**
- A: Pour aller au musée, s'il vous plaît ?
- B: Allez tout droit, puis tournez à droite.
- A: Et ensuite ?
- B: Prenez la première rue à gauche.

**Practice**
1. Which means “turn left”: `Tournez à gauche` / `Tournez à droite`?
2. Complete: `Allez tout ______.`
3. Is `Tournez` a polite instruction or an informal singular instruction?

**Answer key:** 1. Tournez à gauche 2. droit 3. polite/plural instruction.

**Independent task:** Give a three-step route from a station to a café.

**Completion criteria:** Produces at least three understandable direction steps.

## Lesson 04 — Transport and Getting Around
**ID:** `a1-u08-l04`

**Can-do goals**
- Name common transport options.
- Say how you travel to a place.
- Ask a simple transport question.

**Core language**
- **[PLAY]** le bus — bus
- **[PLAY]** le métro — subway
- **[PLAY]** le train — train
- **[PLAY]** le vélo — bicycle
- **[PLAY]** à pied — on foot
- **[PLAY]** en voiture — by car
- **[PLAY]** Je vais au travail en bus. — I go to work by bus.
- **[PLAY]** C'est combien de stations ? — How many stops is it?

**Meaning and use**
Use **en** with many forms of transport: **en bus**, **en train**, **en voiture**. Use **à pied** for walking and **à vélo** for cycling. The preposition is part of the expression and should be learned with the transport word.

**Mini-dialogue [PLAY ALL]**
- A: Tu vas au centre-ville comment ?
- B: Je prends le métro.
- A: C'est loin ?
- B: Non, c'est cinq stations.

**Practice**
1. Complete: `Je vais à l'école ______ bus.`
2. How do you say “on foot”?
3. Translate: “I take the train.”

**Answer key:** 1. en 2. à pied 3. Je prends le train.

**Independent task:** Describe how you get to work, school, or a familiar place.

**Unit review:** Ask for a place, understand directions, and explain how you travel there.

---

# Unit 09 — Shopping & Prices
**Unit ID:** `a1-u09`  
**Communicative outcome:** The learner can ask for items, understand basic prices, and complete a simple purchase.

## Lesson 01 — At a Shop
**ID:** `a1-u09-l01`

**Can-do goals**
- Ask whether an item is available.
- Request a simple product.
- Use polite shop expressions.

**Core language**
- **[PLAY]** Je cherche un cadeau. — I'm looking for a gift.
- **[PLAY]** Vous avez des pommes ? — Do you have apples?
- **[PLAY]** Je voudrais cette chemise. — I'd like this shirt.
- **[PLAY]** C'est tout ? — Is that all?
- **[PLAY]** Oui, merci. — Yes, thank you.
- **[PLAY]** Non, c'est tout. — No, that's all.
- **[PLAY]** autre chose — anything else

**Meaning and use**
**Je cherche…** is a useful way to explain what you are looking for. **Vous avez… ?** asks whether the shop has an item. **Je voudrais…** is a polite request. Demonstratives such as **ce/cette/ces** point to a specific item.

**Mini-dialogue [PLAY ALL]**
- Vendeur: Bonjour, je peux vous aider ?
- Client: Oui, je cherche un cadeau.
- Vendeur: Vous cherchez quelque chose en particulier ?
- Client: Je voudrais cette boîte, s'il vous plaît.

**Practice**
1. Translate: “I'm looking for a gift.”
2. Complete: `Je voudrais ______ chemise.` (feminine “this”)
3. Which is a polite request: `Je veux` / `Je voudrais`?

**Answer key:** 1. Je cherche un cadeau. 2. cette 3. Je voudrais.

**Independent task:** Write a short exchange in which you ask for a product and choose one.

**Completion criteria:** Uses `je cherche`, `vous avez`, and `je voudrais` in a shop context.

## Lesson 02 — Prices and Numbers
**ID:** `a1-u09-l02`

**Can-do goals**
- Ask how much something costs.
- Understand basic prices.
- Use numbers up to 100 in familiar shopping situations.

**Core language**
- **[PLAY]** C'est combien ? — How much is it?
- **[PLAY]** Ça coûte dix euros. — It costs ten euros.
- **[PLAY]** C'est vingt euros. — It's twenty euros.
- **[PLAY]** cher / chère — expensive
- **[PLAY]** pas cher — inexpensive
- **[PLAY]** euros — euros
- **[PLAY]** trente, quarante, cinquante, soixante
- **[PLAY]** soixante-dix, quatre-vingts, quatre-vingt-dix, cent

**Meaning and use**
French numbers from 70 to 99 use combinations that may feel unfamiliar to English speakers: **soixante-dix** (60 + 10), **quatre-vingts** (4 × 20), **quatre-vingt-dix** (4 × 20 + 10). Learn them through repeated listening and price practice.

**Mini-dialogue [PLAY ALL]**
- Client: Excusez-moi, c'est combien ?
- Vendeur: C'est trente-deux euros.
- Client: D'accord. Ce n'est pas trop cher.
- Vendeur: Vous le prenez ?

**Practice**
1. Write 40 in French.
2. Write 80 in French.
3. Translate: “How much is it?”

**Answer key:** 1. quarante 2. quatre-vingts 3. C'est combien ?

**Independent task:** Write five imaginary prices in French words and read them aloud with TTS.

**Completion criteria:** Asks for a price and recognizes common tens up to 100.

## Lesson 03 — Colors, Sizes, and Clothing
**ID:** `a1-u09-l03`

**Can-do goals**
- Name basic clothing items and colors.
- Ask for a size.
- Describe a simple clothing preference.

**Core language**
- **[PLAY]** un pantalon — trousers
- **[PLAY]** une chemise — shirt
- **[PLAY]** une robe — dress
- **[PLAY]** des chaussures — shoes
- **[PLAY]** rouge, bleu / bleue, noir / noire, blanc / blanche
- **[PLAY]** Quelle taille ? — What size?
- **[PLAY]** C'est trop grand. — It's too big.
- **[PLAY]** C'est trop petit. — It's too small.

**Meaning and use**
Color adjectives generally agree with the noun in gender and number, though some color words have special patterns. **Trop** means “too” when something exceeds what is wanted. **Quelle taille ?** is a short, natural question in a shop.

**Mini-dialogue [PLAY ALL]**
- Client: Je peux essayer cette robe ?
- Vendeuse: Bien sûr. Quelle taille ?
- Client: Taille M, s'il vous plaît.
- Vendeuse: Voilà.
- Client: Merci. Elle est un peu grande.

**Practice**
1. Complete: `une chemise ______` (blue, feminine)
2. What does `trop petit` mean?
3. Translate: “What size?”

**Answer key:** 1. bleue 2. too small 3. Quelle taille ?

**Independent task:** Describe an outfit using three clothing words and two colors.

**Completion criteria:** Names basic clothes and asks for a size.

## Lesson 04 — Paying and Finishing a Purchase
**ID:** `a1-u09-l04`

**Can-do goals**
- Ask to pay.
- Understand common payment questions.
- Finish a simple purchase politely.

**Core language**
- **[PLAY]** Je peux payer par carte ? — Can I pay by card?
- **[PLAY]** en espèces — in cash
- **[PLAY]** par carte — by card
- **[PLAY]** Vous avez de la monnaie ? — Do you have change?
- **[PLAY]** Voici. — Here you are.
- **[PLAY]** Gardez la monnaie. — Keep the change.
- **[PLAY]** Merci, bonne journée ! — Thank you, have a nice day!

**Meaning and use**
Use **payer par carte** for paying by card and **payer en espèces** for paying cash. A short question with **Je peux… ?** asks whether something is possible. The phrase **Voici** can accompany handing something over.

**Mini-dialogue [PLAY ALL]**
- Client: Je peux payer par carte ?
- Vendeur: Oui, bien sûr.
- Client: Voilà.
- Vendeur: Merci. Bonne journée !
- Client: Merci, au revoir !

**Practice**
1. Translate: “by card”.
2. Complete: `Je peux ______ par carte ?`
3. Choose the suitable farewell: `Bonne journée` / `Quel âge as-tu ?`

**Answer key:** 1. par carte 2. payer 3. Bonne journée.

**Independent task:** Write a complete shop interaction: request, price, payment, farewell.

**Unit review:** Buy an item, ask its price and size, and pay politely.

---

# Unit 10 — Ability, Needs & Requests
**Unit ID:** `a1-u10`  
**Communicative outcome:** The learner can express ability, needs, permission, and simple requests.

## Lesson 01 — What You Can and Cannot Do
**ID:** `a1-u10-l01`

**Can-do goals**
- Say what you can or cannot do.
- Ask whether another person can do something.

**Core language**
- **[PLAY]** Je peux parler français. — I can speak French.
- **[PLAY]** Je ne peux pas venir. — I can't come.
- **[PLAY]** Tu peux m'aider ? — Can you help me?
- **[PLAY]** Vous pouvez répéter ? — Can you repeat? (polite)
- **[PLAY]** pouvoir — can / to be able to
- **[PLAY]** bien sûr — of course
- **[PLAY]** Désolé, je ne peux pas. — Sorry, I can't.

**Meaning and use**
**Pouvoir** is followed by an infinitive: **Je peux parler**, **Tu peux venir**. It is irregular, so learn the common forms as complete chunks. The negative surrounds the conjugated verb: **Je ne peux pas venir.**

**Mini-dialogue [PLAY ALL]**
- A: Tu peux m'aider ?
- B: Oui, bien sûr.
- A: Tu peux ouvrir la fenêtre ?
- B: Oui, pas de problème.

**Practice**
1. Complete: `Je peux ______ français.` (speak)
2. Make negative: `Je peux venir.`
3. Translate: “Can you repeat, please?” (polite)

**Answer key:** 1. parler 2. Je ne peux pas venir. 3. Vous pouvez répéter, s'il vous plaît ?

**Independent task:** Write three things you can do and two things you cannot do.

**Completion criteria:** Uses pouvoir plus infinitive in simple affirmative and negative sentences.

## Lesson 02 — Wants and Needs
**ID:** `a1-u10-l02`

**Can-do goals**
- Express a want or a need.
- Ask what someone wants or needs.

**Core language**
- **[PLAY]** Je veux un café. — I want a coffee.
- **[PLAY]** Je voudrais un café. — I would like a coffee.
- **[PLAY]** J'ai besoin d'aide. — I need help.
- **[PLAY]** J'ai besoin de repos. — I need rest.
- **[PLAY]** Tu veux venir ? — Do you want to come?
- **[PLAY]** De quoi avez-vous besoin ? — What do you need?
- **[PLAY]** avoir besoin de — to need

**Meaning and use**
**Vouloir** expresses wanting and is often more direct than **je voudrais**, which is more polite. **Avoir besoin de** literally uses “to have” and must be learned as a phrase. Before a noun, the article may contract: **besoin d'un stylo**.

**Mini-dialogue [PLAY ALL]**
- A: Tu veux un café ?
- B: Oui, je voudrais un café, merci.
- A: Tu as besoin de sucre ?
- B: Non, merci.

**Practice**
1. Which is more polite: `Je veux` / `Je voudrais`?
2. Complete: `J'ai besoin ______ aide.`
3. Translate: “I need a pen.”

**Answer key:** 1. Je voudrais 2. d' 3. J'ai besoin d'un stylo.

**Independent task:** Write a short exchange about offering something and asking what the other person needs.

**Completion criteria:** Distinguishes a direct want from a polite request and uses `avoir besoin de`.

## Lesson 03 — Asking for Permission
**ID:** `a1-u10-l03`

**Can-do goals**
- Ask permission in a simple situation.
- Give or refuse permission politely.

**Core language**
- **[PLAY]** Je peux entrer ? — May I come in?
- **[PLAY]** Est-ce que je peux m'asseoir ? — Can I sit down?
- **[PLAY]** Oui, bien sûr. — Yes, of course.
- **[PLAY]** Allez-y. — Go ahead. (polite)
- **[PLAY]** Désolé, pas maintenant. — Sorry, not now.
- **[PLAY]** C'est possible ? — Is it possible?
- **[PLAY]** Excusez-moi. — Excuse me.

**Meaning and use**
French often uses **pouvoir** to ask permission. Context and tone make the request polite. **Est-ce que** is a common way to form a yes/no question and can be used with normal subject–verb order.

**Mini-dialogue [PLAY ALL]**
- A: Excusez-moi, est-ce que je peux m'asseoir ici ?
- B: Oui, bien sûr. Allez-y.
- A: Merci beaucoup.
- B: Je vous en prie.

**Practice**
1. Complete: `Est-ce que je ______ entrer ?`
2. What does `Allez-y` communicate here?
3. Translate: “May I sit down?”

**Answer key:** 1. peux 2. Go ahead / please do. 3. Est-ce que je peux m'asseoir ?

**Independent task:** Create two permission requests and two possible responses.

**Completion criteria:** Forms a polite permission question with pouvoir.

## Lesson 04 — Simple Instructions and Help
**ID:** `a1-u10-l04`

**Can-do goals**
- Ask someone to repeat or speak more slowly.
- Understand basic classroom instructions.
- Use polite requests.

**Core language**
- **[PLAY]** Répétez, s'il vous plaît. — Repeat, please.
- **[PLAY]** Parlez plus lentement, s'il vous plaît. — Speak more slowly, please.
- **[PLAY]** Comment dit-on … en français ? — How do you say … in French?
- **[PLAY]** Comment ça s'écrit ? — How is it written?
- **[PLAY]** Je ne comprends pas. — I don't understand.
- **[PLAY]** Je comprends. — I understand.
- **[PLAY]** Aidez-moi, s'il vous plaît. — Help me, please.

**Meaning and use**
These expressions help learners manage communication when they do not understand. The imperative with **vous** is a polite form for a teacher, stranger, or group. **Comment dit-on… ?** is a useful fixed question for asking how to say something.

**Mini-dialogue [PLAY ALL]**
- A: Ouvrez le livre à la page dix.
- B: Pardon, je ne comprends pas.
- A: Ouvrez le livre, page dix.
- B: Ah, d'accord. Merci.

**Practice**
1. Translate: “I don't understand.”
2. Complete: `Parlez plus ______, s'il vous plaît.` (slowly)
3. Which asks how to spell something: `Comment ça s'écrit ?` / `Où est la gare ?`

**Answer key:** 1. Je ne comprends pas. 2. lentement 3. Comment ça s'écrit ?

**Independent task:** Write a mini classroom conversation using at least three help expressions.

**Unit review:** Ask for help, permission, repetition, and express a need.

---

# Unit 11 — Weather, Seasons & Clothes
**Unit ID:** `a1-u11`  
**Communicative outcome:** The learner can describe basic weather, talk about seasons, and choose suitable clothes.

## Lesson 01 — The Weather
**ID:** `a1-u11-l01`

**Can-do goals**
- Ask about the weather.
- Describe basic weather conditions.

**Core language**
- **[PLAY]** Quel temps fait-il ? — What's the weather like?
- **[PLAY]** Il fait beau. — The weather is nice.
- **[PLAY]** Il fait mauvais. — The weather is bad.
- **[PLAY]** Il fait chaud. — It's hot.
- **[PLAY]** Il fait froid. — It's cold.
- **[PLAY]** Il pleut. — It's raining.
- **[PLAY]** Il neige. — It's snowing.
- **[PLAY]** Il y a du soleil. — It's sunny.

**Meaning and use**
French commonly uses **il fait** for temperature and general weather descriptions, and **il pleut / il neige** for rain and snow. English “it” does not refer to a specific object here; French uses the impersonal **il**.

**Mini-dialogue [PLAY ALL]**
- A: Quel temps fait-il aujourd'hui ?
- B: Il fait froid et il pleut.
- A: Ah bon ! Je prends mon manteau.

**Practice**
1. Translate: “It's hot.”
2. Complete: `Il ______.` (It's raining.)
3. What does `Il neige` mean?

**Answer key:** 1. Il fait chaud. 2. pleut 3. It's snowing.

**Independent task:** Describe the weather today and the weather you prefer.

**Completion criteria:** Asks about weather and uses at least four weather expressions.

## Lesson 02 — Seasons and Months
**ID:** `a1-u11-l02`

**Can-do goals**
- Name the four seasons.
- Name common months.
- Say when you like to travel or do an activity.

**Core language**
- **[PLAY]** le printemps — spring
- **[PLAY]** l'été — summer
- **[PLAY]** l'automne — autumn
- **[PLAY]** l'hiver — winter
- **[PLAY]** janvier, février, mars, avril
- **[PLAY]** mai, juin, juillet, août
- **[PLAY]** septembre, octobre, novembre, décembre
- **[PLAY]** en été — in summer

**Meaning and use**
Use **en** with seasons in many general time expressions: **en été**, **en hiver**. For spring, use **au printemps**. Month names are not capitalized in French. Use **en** with months: **en juillet**.

**Mini-dialogue [PLAY ALL]**
- A: Tu préfères quelle saison ?
- B: Je préfère le printemps.
- A: Pourquoi ?
- B: Il fait doux et j'aime les fleurs.

**Practice**
1. What is `l'automne`?
2. Complete: `Je voyage ______ juillet.`
3. Complete: `______ printemps, il fait souvent doux.`

**Answer key:** 1. autumn 2. en 3. Au.

**Independent task:** Say your favorite season and month and give one simple reason.

**Completion criteria:** Names the four seasons and uses basic time prepositions with seasons and months.

## Lesson 03 — Clothes for the Weather
**ID:** `a1-u11-l03`

**Can-do goals**
- Name common weather-related clothes.
- Say what you wear in a particular condition.

**Core language**
- **[PLAY]** un manteau — coat
- **[PLAY]** une veste — jacket
- **[PLAY]** un pull — sweater
- **[PLAY]** un tee-shirt — T-shirt
- **[PLAY]** une écharpe — scarf
- **[PLAY]** des bottes — boots
- **[PLAY]** Je porte un manteau. — I'm wearing a coat.
- **[PLAY]** Je mets une veste. — I'm putting on a jacket.

**Meaning and use**
**Porter** describes what someone wears; **mettre** often describes the action of putting something on. English uses “wear” for both contexts more flexibly, so notice the difference in French.

**Mini-dialogue [PLAY ALL]**
- A: Il fait froid. Tu portes quoi ?
- B: Je porte un manteau et une écharpe.
- A: Et demain ?
- B: Je mets un pull.

**Practice**
1. Which verb describes wearing something: `porter` / `mettre`?
2. Translate: “I'm putting on a jacket.”
3. Name two items you wear when it is cold.

**Answer key:** 1. porter 2. Je mets une veste. 3. Example: un manteau, une écharpe.

**Independent task:** Describe what you wear on a hot day and on a cold day.

**Completion criteria:** Names at least five clothing items and distinguishes porter from mettre in basic contexts.

## Lesson 04 — Making Simple Weather Plans
**ID:** `a1-u11-l04`

**Can-do goals**
- Suggest a simple activity based on the weather.
- Say what you are going to do.

**Core language**
- **[PLAY]** On va au parc ? — Shall we go to the park?
- **[PLAY]** Il fait beau, allons nous promener. — The weather is nice; let's go for a walk.
- **[PLAY]** Je vais rester à la maison. — I'm going to stay at home.
- **[PLAY]** Je vais prendre un parapluie. — I'm going to take an umbrella.
- **[PLAY]** un parapluie — an umbrella
- **[PLAY]** se promener — to go for a walk
- **[PLAY]** peut-être — maybe

**Meaning and use**
The near future is formed with **aller + infinitive**: **Je vais sortir**, **Nous allons marcher**. It is useful for simple plans and intentions. Do not confuse the conjugated form of **aller** with the infinitive that follows.

**Mini-dialogue [PLAY ALL]**
- A: Il fait beau. On va au parc ?
- B: Bonne idée ! On va marcher.
- A: Il va pleuvoir demain.
- B: Alors, je vais prendre un parapluie.

**Practice**
1. Complete: `Je vais ______ (rester) à la maison.`
2. Translate: “I'm going to take an umbrella.”
3. Identify the near-future structure: `aller + infinitive` / `être + adjective`.

**Answer key:** 1. rester 2. Je vais prendre un parapluie. 3. aller + infinitive.

**Independent task:** Make three simple plans for different weather conditions.

**Unit review:** Describe the weather, choose clothes, and say what you are going to do.

---

# Unit 12 — Plans, Invitations & Everyday Interaction
**Unit ID:** `a1-u12`  
**Communicative outcome:** The learner can make simple plans, arrange a time and place, and manage a short everyday exchange.

## Lesson 01 — Talking About Near-Future Plans
**ID:** `a1-u12-l01`

**Can-do goals**
- Say what you are going to do.
- Ask another person about a plan.

**Core language**
- **[PLAY]** Qu'est-ce que tu vas faire demain ? — What are you going to do tomorrow?
- **[PLAY]** Je vais étudier. — I'm going to study.
- **[PLAY]** Nous allons voyager. — We're going to travel.
- **[PLAY]** Elle va travailler. — She's going to work.
- **[PLAY]** Je vais visiter Paris. — I'm going to visit Paris.
- **[PLAY]** ce soir — this evening
- **[PLAY]** la semaine prochaine — next week

**Meaning and use**
Use **aller + infinitive** for the near future. The verb **aller** changes with the subject; the second verb stays in the infinitive: **je vais faire**, **tu vas sortir**, **nous allons voyager**.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce que tu vas faire ce soir ?
- B: Je vais regarder un film.
- A: Et demain ?
- B: Je vais travailler.

**Practice**
1. Complete: `Tu ______ aller au cinéma.` 
2. Complete: `Nous allons ______ (visiter) Lyon.`
3. Translate: “She's going to study.”

**Answer key:** 1. vas 2. visiter 3. Elle va étudier.

**Independent task:** Write three plans: tonight, tomorrow, and next week.

**Completion criteria:** Forms the near future with the correct form of aller plus infinitive.

## Lesson 02 — Arranging a Time and Place
**ID:** `a1-u12-l02`

**Can-do goals**
- Suggest a time and place to meet.
- Confirm or change a simple arrangement.

**Core language**
- **[PLAY]** On se retrouve où ? — Where shall we meet?
- **[PLAY]** On se retrouve à quelle heure ? — What time shall we meet?
- **[PLAY]** devant le café — in front of the café
- **[PLAY]** à quinze heures — at 3 p.m.
- **[PLAY]** Ça te va ? — Does that work for you?
- **[PLAY]** Oui, ça me va. — Yes, that works for me.
- **[PLAY]** Je suis en retard. — I'm late.
- **[PLAY]** J'arrive. — I'm on my way / I'm arriving.

**Meaning and use**
**On se retrouve… ?** is a common conversational way to arrange a meeting. **Ça te va ?** checks whether a suggestion works for the other person. For a polite arrangement, adapt the wording to **vous** where appropriate.

**Mini-dialogue [PLAY ALL]**
- A: On se retrouve où ?
- B: Devant le café.
- A: À quinze heures ?
- B: Oui, ça me va. À tout à l'heure !

**Practice**
1. Translate: “What time shall we meet?”
2. Complete: `Oui, ça me ______.`
3. What does `Je suis en retard` mean?

**Answer key:** 1. On se retrouve à quelle heure ? 2. va 3. I'm late.

**Independent task:** Arrange a meeting with a friend using a place, a time, and a confirmation.

**Completion criteria:** Suggests and confirms a simple meeting arrangement.

## Lesson 03 — Invitations, Responses, and Changes
**ID:** `a1-u12-l03`

**Can-do goals**
- Invite someone to an event.
- Accept, decline, or suggest another time.
- Give a simple reason.

**Core language**
- **[PLAY]** Tu es libre samedi ? — Are you free on Saturday?
- **[PLAY]** Tu veux venir chez moi ? — Do you want to come to my place?
- **[PLAY]** Avec plaisir ! — I'd love to!
- **[PLAY]** Désolé, je suis occupé. — Sorry, I'm busy. (masculine speaker)
- **[PLAY]** Désolée, je suis occupée. — Sorry, I'm busy. (feminine speaker)
- **[PLAY]** On peut faire ça dimanche. — We can do that on Sunday.
- **[PLAY]** Ça marche ! — That works!

**Meaning and use**
Use **être libre** to ask whether someone is available. **Occupé/occupée** agrees with the speaker. **On peut + infinitive** offers a possible alternative. Keep the response short and friendly.

**Mini-dialogue [PLAY ALL]**
- A: Tu es libre samedi ? Tu veux venir chez moi ?
- B: Avec plaisir ! À quelle heure ?
- A: Vers dix-neuf heures.
- B: Désolée, je suis occupée samedi. On peut faire ça dimanche ?
- A: Oui, ça marche !

**Practice**
1. Translate: “Are you free on Saturday?”
2. Complete: `On peut ______ ça dimanche.` (do)
3. Choose an alternative suggestion: `On peut faire ça dimanche.` / `Je m'appelle Anna.`

**Answer key:** 1. Tu es libre samedi ? 2. faire 3. On peut faire ça dimanche.

**Independent task:** Write an invitation, a decline with a reason, and a new suggestion.

**Completion criteria:** Handles an invitation with an acceptance or a polite alternative.

## Lesson 04 — A Complete A1 Everyday Conversation
**ID:** `a1-u12-l04`

**Can-do goals**
- Combine greetings, personal information, preferences, plans, and simple requests.
- Sustain a short, prepared everyday conversation.
- Recognize when to use polite or informal forms.

**Core language review**
- **[PLAY]** Bonjour, comment ça va ?
- **[PLAY]** Je m'appelle…
- **[PLAY]** J'habite à…
- **[PLAY]** Je parle un peu français.
- **[PLAY]** J'aime…
- **[PLAY]** Je voudrais…
- **[PLAY]** Est-ce que tu peux… ?
- **[PLAY]** On se retrouve à… ?
- **[PLAY]** À bientôt !

**Integrated dialogue [PLAY ALL]**
- A: Salut ! Je m'appelle Camille. Et toi ?
- B: Moi, c'est Alex. Enchanté !
- A: Tu habites ici ?
- B: Oui, j'habite à Lille. Je parle anglais et un peu français.
- A: Tu aimes le cinéma ?
- B: Oui, j'adore les films. Et toi ?
- A: Moi aussi. Tu es libre samedi ?
- B: Oui, avec plaisir !
- A: On se retrouve devant le cinéma à dix-huit heures ?
- B: Ça me va. À samedi !
- A: À samedi !

**Practice — integrated tasks**
1. Introduce yourself in 4–5 sentences.
2. Ask another person where they live and which languages they speak.
3. Ask about a preference and respond with your own.
4. Invite the person to an activity and agree on a time and place.
5. Ask for repetition politely if you do not understand.

**Suggested answers**
- `Je m'appelle Alex. J'habite à Lille. Je parle anglais et un peu français.`
- `Tu habites où ? Tu parles quelles langues ?`
- `Tu aimes le cinéma ? Oui, j'aime beaucoup le cinéma.`
- `Tu es libre samedi ? On se retrouve devant le cinéma à dix-huit heures ?`
- `Vous pouvez répéter, s'il vous plaît ?`

**Independent final task:** Record or write a 10–12 line conversation that includes a greeting, introduction, one personal detail, one preference, one invitation, a time/place arrangement, and a farewell.

**Completion criteria**
- Can exchange basic personal information.
- Can use familiar present-tense patterns in short sentences.
- Can ask and answer simple questions.
- Can express likes, needs, ability, and near-future plans.
- Can manage common café, shop, home, and direction interactions.
- Can use a basic polite register with `vous` and informal register with `tu`.
- Can ask for repetition or clarification when communication breaks down.

**Unit review:** This lesson is the A1 capstone. Use the integrated task as a practical demonstration, not as a high-stakes exam.

---

# A1 Assessment Blueprint

## Formative checks
- Each lesson includes short recognition and production tasks.
- Each unit ends with a practical review task.
- Answers should include a brief explanation, not only a correct/incorrect marker.
- Allow retries. Keep the learner's first attempt and later attempts separate if the app supports attempt history.

## Suggested end-of-course assessment
1. **Listening (20%)**: Play short original Frenchie recordings or device TTS dialogues; learner identifies greetings, times, prices, places, and simple personal details. Do not claim TTS is a human recording.
2. **Reading (20%)**: Short original messages, schedules, menus, and descriptions.
3. **Language in context (20%)**: Choose or complete common A1 forms in meaningful situations.
4. **Writing (20%)**: A short personal profile and a short invitation/response.
5. **Speaking/production (20%)**: Learner records or speaks a prepared self-introduction and everyday dialogue. Unless a separate validated speech-assessment feature exists, do not automatically grade pronunciation.

## A1 outcome checklist
A learner who completes this course should be able to:
- Understand and use familiar everyday expressions and very basic phrases.
- Introduce themselves and others and ask/answer simple questions about personal details.
- Interact simply when the other person speaks slowly and clearly.
- Describe basic routines, preferences, family, home, town, food, weather, and simple plans.
- Handle predictable beginner interactions such as ordering, shopping, asking directions, and arranging a meeting.

This is a course-design target aligned to the broad A1 communicative scope, not a claim that completion alone certifies CEFR proficiency.

# Content QA and release checklist

- [ ] All lesson IDs are unique and follow the `a1-uXX-lXX` convention.
- [ ] Every French target phrase is preserved exactly, including accents and apostrophes.
- [ ] All `[PLAY]` strings have an individual `fr-FR` TTS control.
- [ ] Every dialogue has line-level playback and a separate `[PLAY ALL]` control.
- [ ] TTS is described as listening/repetition, never automatic pronunciation scoring.
- [ ] Answer keys are hidden until submission.
- [ ] `tu` and `vous` forms remain consistent within each dialogue.
- [ ] French capitalization is preserved: days, months, and language names are lowercase unless they begin a sentence or appear in a proper name.
- [ ] Content is stored under the `en-fr` path and progress is path-aware.
- [ ] No legacy Mon Vocab content is silently imported.
- [ ] No unlicensed third-party images, audio, textbook extracts, or copied exercises are added.
- [ ] Native-speaker review is completed before public release, especially for regional usage and conversational naturalness.
- [ ] Accessibility: audio controls have text labels; all content remains usable without audio.
- [ ] Offline behavior is clear if browser/device speech synthesis is unavailable.

## Known editorial notes for review
- The course intentionally teaches a practical beginner core, not every A1 grammar point.
- French number forms from 70–99 should receive extra listening practice.
- Some regional vocabulary differs (for example, words for meals and everyday objects). This course uses broadly understandable standard French.
- The `ne` in negative sentences is included in teaching content even though it is often omitted in casual speech.
- Do not teach `Comme ci, comme ça` as the default everyday answer to “How are you?”; it is less central to natural beginner interaction than `Ça va`, `Ça va bien`, or `Pas très bien`.
- Before release, review every dialogue with a proficient French speaker and verify audio output on supported Android devices.

---
**End of Frenchie A1 authored content.**
