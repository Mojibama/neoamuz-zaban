# Frenchie A1 — Original Course Content
**Version:** 1.0  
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

Do not import material from the legacy Mon Vocab dataset unless its commercial-use rights are separately cleared. In particular, material carrying CC BY-NC-SA 4.0 is not suitable for a commercial release without additional permission. Any future external asset must have a verified license and attribution record. This policy reduces copyright risk but is not a legal opinion or a guarantee against claims.

## Course design

The course uses communicative, situation-based learning. Grammar is introduced through meaning and use, not as isolated terminology. English/French comparisons focus on differences in how speakers express an intention. A structure in one language should not automatically be treated as an exact equivalent in the other.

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

# Unit 01 — Greetings & First Encounters
**Unit ID:** `a1-u01`  
**Communicative outcome:** The learner can greet someone, ask how they are, exchange names, and manage a short first encounter.

## Lesson 01 — Saying Hello and Goodbye
**ID:** `a1-u01-l01`

**Can-do goals**
- Greet someone at different times of day.
- Choose a suitable greeting or farewell in a simple social situation.

**Core language**
- **[PLAY]** Bonjour. — Hello / Good morning / Good afternoon.
- **[PLAY]** Salut ! — Hi! / Bye! (informal)
- **[PLAY]** Bonsoir. — Good evening.
- **[PLAY]** Au revoir. — Goodbye.
- **[PLAY]** À bientôt. — See you soon.
- **[PLAY]** Bonne journée ! — Have a nice day!
- **[PLAY]** Bonne soirée ! — Have a nice evening!
- **[PLAY]** Bonne nuit. — Good night (when someone is going to bed).

**Meaning and use**
English often distinguishes “Good morning” and “Good afternoon.” French commonly uses **Bonjour** for both. **Bonsoir** is used when greeting someone in the evening. **Bonne nuit** is not the normal way to greet someone at night; it is a bedtime farewell. **Salut** is informal and can mean either “hi” or “bye.”

**Mini-dialogue [PLAY ALL]**
- A: Bonjour !
- B: Bonjour ! Comment ça va ?
- A: Très bien, merci. Au revoir !
- B: À bientôt !

**Practice**
1. You enter a small shop during the day. Choose: `Bonjour` / `Bonne nuit`.
2. You say goodbye to a friend informally. Choose: `Salut` / `Bonsoir`.
3. Complete: “Have a nice day!” → `__________ !`

**Answer key:** 1. Bonjour. 2. Salut. 3. Bonne journée.

**Independent task:** Write a two-line greeting and farewell for (a) a shopkeeper and (b) a friend.

**Completion criteria:** Correctly distinguishes daytime greeting, evening greeting, informal greeting, and bedtime farewell.

## Lesson 02 — Asking How Someone Is
**ID:** `a1-u01-l02`

**Can-do goals**
- Ask how someone is.
- Give a short positive, neutral, or negative answer.
- Ask the question back.

**Core language**
- **[PLAY]** Comment allez-vous ? — How are you? (polite / plural)
- **[PLAY]** Comment vas-tu ? — How are you? (informal singular)
- **[PLAY]** Comment ça va ? — How are things? / How are you?
- **[PLAY]** Ça va ? — You okay? / How's it going?
- **[PLAY]** Ça va bien, merci. — I'm fine, thank you.
- **[PLAY]** Très bien, merci. — Very well, thank you.
- **[PLAY]** Ça va. — I'm okay.
- **[PLAY]** Pas très bien. — Not very well.
- **[PLAY]** Et vous ? — And you? (polite / plural)
- **[PLAY]** Et toi ? — And you? (informal singular)

**Meaning and use**
French uses different verb forms with **tu** and **vous**. Use **Comment vas-tu ? / Et toi ?** together in an informal exchange, and **Comment allez-vous ? / Et vous ?** in a polite or plural exchange. **Comment ça va ?** and **Ça va ?** are common conversational options and do not contain tu/vous.

**Mini-dialogue [PLAY ALL]**
- A: Bonjour, Léa ! Comment ça va ?
- B: Ça va très bien, merci. Et toi ?
- A: Ça va bien, merci !

**Practice**
1. Complete the polite pair: `Comment allez-vous ? — Et ______ ?`
2. Complete the informal pair: `Comment vas-tu ? — Et ______ ?`
3. Choose a natural short answer to “Ça va ?”: `Ça va, merci.` / `Je m'appelle Paul.`

**Answer key:** 1. vous 2. toi 3. Ça va, merci.

**Independent task:** Create a three-turn exchange with a classmate. Ask, answer, and return the question.

**Completion criteria:** Uses matching tu/vous forms and gives an appropriate short response.

## Lesson 03 — Introducing Yourself
**ID:** `a1-u01-l03`

**Can-do goals**
- Say your name.
- Give a simple introduction.
- Ask someone’s name.

**Core language**
- **[PLAY]** Je m'appelle Emma. — My name is Emma.
- **[PLAY]** Moi, c'est Lucas. — I'm Lucas. / Me, I'm Lucas.
- **[PLAY]** Et toi ? — And you?
- **[PLAY]** Enchanté. — Nice to meet you. (masculine speaker)
- **[PLAY]** Enchantée. — Nice to meet you. (feminine speaker)
- **[PLAY]** Ravi de te rencontrer. — Pleased to meet you. (masculine speaker)
- **[PLAY]** Ravie de te rencontrer. — Pleased to meet you. (feminine speaker)

**Meaning and use**
English “My name is…” maps naturally to **Je m'appelle…**. In casual conversation, **Moi, c'est…** is also very common. The final written `-e` in **enchantée/ravie** reflects agreement in writing; the final consonant is not pronounced in these forms.

**Mini-dialogue [PLAY ALL]**
- A: Salut ! Je m'appelle Emma. Et toi ?
- B: Moi, c'est Noah.
- A: Enchantée !
- B: Enchanté !

**Practice**
1. Put the words in order: `m'appelle / Je / Sofia`.
2. Complete: `Moi, c'______ Adam.`
3. A female speaker writes: `Enchanté` or `Enchantée`?

**Answer key:** 1. Je m'appelle Sofia. 2. est 3. Enchantée.

**Independent task:** Introduce yourself in two or three sentences. Use your real name or an invented name.

**Completion criteria:** Produces a clear self-introduction and responds naturally to another person's introduction.

## Lesson 04 — Formal or Informal?
**ID:** `a1-u01-l04`

**Can-do goals**
- Recognize when to use tu and vous.
- Choose a consistent form of address in a short exchange.

**Core language**
- **[PLAY]** Tu t'appelles comment ? — What's your name? (informal)
- **[PLAY]** Comment vous appelez-vous ? — What is your name? (polite)
- **[PLAY]** Tu vas bien ? — Are you well? (informal)
- **[PLAY]** Vous allez bien ? — Are you well? (polite / plural)
- **[PLAY]** S'il vous plaît. — Please (polite).
- **[PLAY]** S'il te plaît. — Please (informal).

**Meaning and use**
**Tu** addresses one person informally. **Vous** addresses more than one person, or one person in a polite/formal interaction. English “you” does not show this distinction in the pronoun itself, so the social context matters. Avoid mixing forms in the same exchange unless there is a clear reason.

**Mini-dialogue [PLAY ALL]**
- A: Bonjour Madame. Comment vous appelez-vous ?
- B: Je m'appelle Claire Martin. Et vous ?
- A: Je m'appelle David. Enchanté.
- B: Enchantée.

**Practice**
1. Talking to a close friend: `tu` or `vous`?
2. Talking politely to an adult you do not know: `tu` or `vous` is the safer starting point?
3. Complete the polite request: `S'il ______ plaît.`

**Answer key:** 1. tu 2. vous 3. vous.

**Independent task:** Write one informal and one polite greeting exchange. Keep the pronouns and verb forms consistent.

**Unit review:** Greet a person, ask how they are, introduce yourself, and choose tu or vous appropriately.

---

# Unit 02 — Personal Information
**Unit ID:** `a1-u02`  
**Communicative outcome:** The learner can exchange basic information about identity, age, nationality, languages, and contact details.

## Lesson 01 — Saying Where You Are From
**ID:** `a1-u02-l01`

**Can-do goals**
- Say where you are from.
- Ask another person where they are from.

**Core language**
- **[PLAY]** Tu viens d'où ? — Where are you from? (informal)
- **[PLAY]** Vous venez d'où ? — Where are you from? (polite)
- **[PLAY]** Je viens du Canada. — I'm from Canada.
- **[PLAY]** Je viens de France. — I'm from France.
- **[PLAY]** Je viens des États-Unis. — I'm from the United States.
- **[PLAY]** Je viens d'Iran. — I'm from Iran.
- **[PLAY]** J'habite à Toronto. — I live in Toronto.

**Meaning and use**
French place names are often introduced by **de**, **du**, **de la**, **des**, or **d'**. The form depends on the name and its grammatical gender/number. Learn the preposition together with each country rather than translating English “from” mechanically.

**Mini-dialogue [PLAY ALL]**
- A: Tu viens d'où, Maya ?
- B: Je viens du Canada. Et toi ?
- A: Je viens de France, mais j'habite à Boston.

**Practice**
1. Complete: `Je viens ______ France.`
2. Complete: `Je viens ______ Canada.`
3. Translate into French: “I live in Boston.” Use `J'habite à…`.

**Answer key:** 1. de 2. du 3. J'habite à Boston.

**Independent task:** Say where you are from and where you live. These can be different places.

**Completion criteria:** Uses a suitable place preposition in familiar examples and distinguishes origin from current residence.

## Lesson 02 — Nationalities
**ID:** `a1-u02-l02`

**Can-do goals**
- State a nationality.
- Ask about nationality.
- Recognize basic masculine and feminine forms.

**Core language**
- **[PLAY]** Tu es de quelle nationalité ? — What's your nationality?
- **[PLAY]** Je suis canadien. — I'm Canadian. (masculine)
- **[PLAY]** Je suis canadienne. — I'm Canadian. (feminine)
- **[PLAY]** Je suis français. — I'm French. (masculine)
- **[PLAY]** Je suis française. — I'm French. (feminine)
- **[PLAY]** Je suis américain. — I'm American. (masculine)
- **[PLAY]** Je suis américaine. — I'm American. (feminine)

**Meaning and use**
Many nationality adjectives change form to agree with the person described. In French, nationality adjectives are normally lowercase when used as adjectives: **un étudiant français**. Country names are capitalized. Some nationality forms are irregular; learn common forms as pairs.

**Mini-dialogue [PLAY ALL]**
- A: Tu es de quelle nationalité ?
- B: Je suis canadienne. Et toi ?
- A: Je suis français.

**Practice**
1. Choose the feminine form: `canadien` / `canadienne`.
2. Complete: `Je ______ américaine.` 
3. Correct the capitalization: `Je suis Français.` when describing nationality as an adjective.

**Answer key:** 1. canadienne 2. suis 3. Je suis français.

**Independent task:** Write two sentences: one about your nationality and one about a person from another country.

**Completion criteria:** Uses être with a nationality adjective and recognizes common gender agreement.

## Lesson 03 — Age and Numbers
**ID:** `a1-u02-l03`

**Can-do goals**
- Ask and give age.
- Understand and use numbers from 0 to 20.
- Give a simple phone number digit by digit.

**Core language**
- **[PLAY]** Quel âge as-tu ? — How old are you?
- **[PLAY]** J'ai vingt ans. — I'm twenty years old.
- **[PLAY]** zéro, un, deux, trois, quatre, cinq
- **[PLAY]** six, sept, huit, neuf, dix
- **[PLAY]** onze, douze, treize, quatorze, quinze
- **[PLAY]** seize, dix-sept, dix-huit, dix-neuf, vingt
- **[PLAY]** Quel est ton numéro ? — What's your number?

**Meaning and use**
French uses **avoir** (“to have”) for age: literally, “I have twenty years.” Do not use **être** for age. Phone numbers are commonly read as separate number groups or digits depending on context; at beginner level, practice saying each digit clearly.

**Mini-dialogue [PLAY ALL]**
- A: Quel âge as-tu ?
- B: J'ai dix-neuf ans. Et toi ?
- A: J'ai vingt ans.

**Practice**
1. Complete: `J'______ dix-huit ans.`
2. Translate: “How old are you?” (informal)
3. Write 14 in French.

**Answer key:** 1. ai 2. Quel âge as-tu ? 3. quatorze.

**Independent task:** Say your age (real or fictional) and spell out a fictional four-digit code one digit at a time.

**Completion criteria:** Uses avoir for age and recognizes numbers 0–20.

## Lesson 04 — Languages and Contact Details
**ID:** `a1-u02-l04`

**Can-do goals**
- Say which languages you speak.
- Ask for a phone number or email address.
- Spell a name or simple email address slowly.

**Core language**
- **[PLAY]** Tu parles quelles langues ? — What languages do you speak?
- **[PLAY]** Je parle anglais et français. — I speak English and French.
- **[PLAY]** Je parle un peu français. — I speak a little French.
- **[PLAY]** Je ne parle pas espagnol. — I don't speak Spanish.
- **[PLAY]** Quelle est ton adresse e-mail ? — What's your email address?
- **[PLAY]** Mon numéro de téléphone, c'est… — My phone number is…
- **[PLAY]** Ça s'écrit comment ? — How do you spell that?

**Meaning and use**
Use **parler** for languages. In French, language names are lowercase: **le français**, **l'anglais**. To say you do not speak a language, use **ne… pas** around the conjugated verb: **Je ne parle pas…** In everyday speech, the first **ne** is often dropped, but learners should first master the complete form.

**Mini-dialogue [PLAY ALL]**
- A: Tu parles quelles langues ?
- B: Je parle anglais et un peu français.
- A: Quelle est ton adresse e-mail ?
- B: C'est lea.martin@example.com.

**Practice**
1. Complete: `Je ______ anglais.`
2. Make the sentence negative: `Je parle allemand.`
3. Translate: “I speak a little French.”

**Answer key:** 1. parle 2. Je ne parle pas allemand. 3. Je parle un peu français.

**Independent task:** Create a short personal profile with your name, age, city, nationality, languages, and a fictional contact detail.

**Unit review:** Give a 5–6 sentence personal introduction using information from all four lessons.

---

# Unit 03 — Family & People
**Unit ID:** `a1-u03`  
**Communicative outcome:** The learner can name close family members and give simple descriptions of people.

## Lesson 01 — Family Members
**ID:** `a1-u03-l01`

**Can-do goals**
- Name close family members.
- Say who someone is in your family.

**Core language**
- **[PLAY]** la famille — family
- **[PLAY]** la mère — mother
- **[PLAY]** le père — father
- **[PLAY]** les parents — parents
- **[PLAY]** le frère — brother
- **[PLAY]** la sœur — sister
- **[PLAY]** le fils — son
- **[PLAY]** la fille — daughter
- **[PLAY]** C'est ma sœur. — This is my sister.

**Meaning and use**
French possessives agree with the noun that follows, not with the owner's gender: **mon frère**, **ma sœur**, **mes parents**. Use **c'est** to identify a person or thing.

**Mini-dialogue [PLAY ALL]**
- A: Qui est-ce ?
- B: C'est mon frère, Hugo.
- A: Et elle ?
- B: C'est ma sœur, Nina.

**Practice**
1. Complete: `C'est ______ mère.` (my)
2. Complete: `Ce sont ______ parents.` (my)
3. Choose: `mon sœur` / `ma sœur`.

**Answer key:** 1. ma 2. mes 3. ma sœur.

**Independent task:** Introduce three fictional family members using `C'est…` or `Ce sont…`.

**Completion criteria:** Names close relatives and selects mon/ma/mes correctly in familiar examples.

## Lesson 02 — Describing People
**ID:** `a1-u03-l02`

**Can-do goals**
- Describe someone's basic appearance.
- Use common adjectives with simple agreement.

**Core language**
- **[PLAY]** grand / grande — tall
- **[PLAY]** petit / petite — short / small
- **[PLAY]** jeune — young
- **[PLAY]** âgé / âgée — elderly
- **[PLAY]** sympa — nice / friendly
- **[PLAY]** drôle — funny
- **[PLAY]** Il est grand. — He is tall.
- **[PLAY]** Elle est petite. — She is short.

**Meaning and use**
Many French adjectives change spelling to agree with the person or thing described. A common pattern adds **-e** for the feminine form, but not every adjective follows the same pattern. **Sympa** and **drôle** have the same spoken form for masculine and feminine.

**Mini-dialogue [PLAY ALL]**
- A: Comment est ta sœur ?
- B: Elle est jeune et très sympa.
- A: Et ton frère ?
- B: Il est grand et drôle.

**Practice**
1. Feminine form of `grand`: ______.
2. Complete: `Elle ______ petite.`
3. Does `sympa` change pronunciation between masculine and feminine?

**Answer key:** 1. grande 2. est 3. No.

**Independent task:** Describe two people using two adjectives each. Avoid sensitive or judgmental descriptions.

**Completion criteria:** Uses être plus adjective and makes basic agreement in common forms.

## Lesson 03 — Possession and Personal Objects
**ID:** `a1-u03-l03`

**Can-do goals**
- Say who owns a familiar object.
- Use mon, ma, mes, ton, ta, tes.

**Core language**
- **[PLAY]** mon téléphone — my phone
- **[PLAY]** ma clé — my key
- **[PLAY]** mes livres — my books
- **[PLAY]** ton sac — your bag (informal)
- **[PLAY]** ta voiture — your car (informal)
- **[PLAY]** tes lunettes — your glasses (informal)
- **[PLAY]** C'est à moi. — It's mine.
- **[PLAY]** C'est à toi ? — Is it yours?

**Meaning and use**
Choose the possessive according to the noun: masculine singular, feminine singular, or plural. Before a feminine singular noun beginning with a vowel sound, French uses **mon** for easier pronunciation: **mon amie**.

**Mini-dialogue [PLAY ALL]**
- A: C'est ton téléphone ?
- B: Non, c'est mon téléphone.
- A: Et ces clés ?
- B: Ce sont mes clés.

**Practice**
1. `______ voiture` (my)
2. `______ livres` (your, informal)
3. Choose the correct form: `mon amie` / `ma amie`.

**Answer key:** 1. ma 2. tes 3. mon amie.

**Independent task:** List five objects you own and describe them with mon, ma, or mes.

**Completion criteria:** Selects possessives by noun gender and number.

## Lesson 04 — Who Is This? Introducing Other People
**ID:** `a1-u03-l04`

**Can-do goals**
- Introduce another person.
- Ask who someone is.
- Distinguish `il`, `elle`, and `ils/elles` in simple contexts.

**Core language**
- **[PLAY]** Qui est-ce ? — Who is it?
- **[PLAY]** C'est mon ami. — This is my friend. (male)
- **[PLAY]** C'est mon amie. — This is my friend. (female)
- **[PLAY]** Il s'appelle Karim. — His name is Karim.
- **[PLAY]** Elle s'appelle Zoé. — Her name is Zoé.
- **[PLAY]** Ils sont étudiants. — They are students. (masculine/mixed group)
- **[PLAY]** Elles sont étudiantes. — They are students. (all-female group)

**Meaning and use**
**C'est** is commonly used to identify a person: **C'est mon ami.** Use **il/elle** to continue talking about that person. In the plural, **ils** is used for an all-male or mixed group; **elles** is used for an all-female group.

**Mini-dialogue [PLAY ALL]**
- A: Qui est-ce ?
- B: C'est mon amie, Zoé.
- A: Elle habite ici ?
- B: Oui, elle habite à Lyon.

**Practice**
1. “Her name is Zoé.” → `______ s'appelle Zoé.`
2. A group of two women: `ils` or `elles`?
3. Complete: `C'______ mon ami.`

**Answer key:** 1. Elle 2. elles 3. est.

**Independent task:** Introduce two friends and say where they live.

**Unit review:** Present a fictional family or friend group using family words, possessives, adjectives, and `il/elle`.

---

# Unit 04 — Daily Life & Time
**Unit ID:** `a1-u04`  
**Communicative outcome:** The learner can describe a simple daily routine, say the time, and talk about days and frequency.

## Lesson 01 — Everyday Actions
**ID:** `a1-u04-l01`

**Can-do goals**
- Name common daily activities.
- Describe a simple routine in the present tense.

**Core language**
- **[PLAY]** se réveiller — to wake up
- **[PLAY]** se lever — to get up
- **[PLAY]** prendre le petit-déjeuner — to have breakfast
- **[PLAY]** travailler — to work
- **[PLAY]** étudier — to study
- **[PLAY]** rentrer à la maison — to go home
- **[PLAY]** dîner — to have dinner
- **[PLAY]** Je travaille le matin. — I work in the morning.

**Meaning and use**
French present-tense verbs change according to the subject. For regular **-er** verbs, the endings are commonly **-e, -es, -e, -ons, -ez, -ent**. The final **-ent** in the third-person plural is silent. Reflexive verbs such as **se lever** use a reflexive pronoun: **je me lève**.

**Mini-dialogue [PLAY ALL]**
- A: Tu travailles le matin ?
- B: Oui, je travaille le matin et j'étudie le soir.
- A: Tu rentres à quelle heure ?
- B: Je rentre à six heures.

**Practice**
1. Complete: `Je ______ (travailler) le soir.`
2. Complete: `Nous ______ (étudier) le français.`
3. Choose: `Je me lève` / `Je me lever`.

**Answer key:** 1. travaille 2. étudions 3. Je me lève.

**Independent task:** Write four sentences about a typical weekday.

**Completion criteria:** Uses common present-tense forms and at least one reflexive routine verb.

## Lesson 02 — Telling the Time
**ID:** `a1-u04-l02`

**Can-do goals**
- Ask and tell the time.
- Say when an activity happens.

**Core language**
- **[PLAY]** Quelle heure est-il ? — What time is it?
- **[PLAY]** Il est huit heures. — It's eight o'clock.
- **[PLAY]** Il est huit heures et demie. — It's half past eight.
- **[PLAY]** Il est neuf heures quinze. — It's 9:15.
- **[PLAY]** à sept heures — at seven o'clock
- **[PLAY]** vers midi — around noon
- **[PLAY]** à minuit — at midnight

**Meaning and use**
French tells clock time with **Il est…**. For scheduled activities, use **à** before the time: **Je commence à neuf heures.** In everyday conversation, both the 24-hour clock and familiar 12-hour expressions may be heard; learn the basic hour structure first.

**Mini-dialogue [PLAY ALL]**
- A: Quelle heure est-il ?
- B: Il est sept heures et demie.
- A: Le cours commence à quelle heure ?
- B: À huit heures.

**Practice**
1. Translate: “It's six o'clock.”
2. Complete: `Le film commence ______ neuf heures.`
3. What does `midi` mean?

**Answer key:** 1. Il est six heures. 2. à 3. noon.

**Independent task:** Write your morning schedule with three times.

**Completion criteria:** Asks and gives the time and uses `à` for a scheduled event.

## Lesson 03 — Days and Weekly Schedules
**ID:** `a1-u04-l03`

**Can-do goals**
- Name the days of the week.
- Talk about a weekly activity.

**Core language**
- **[PLAY]** lundi, mardi, mercredi, jeudi
- **[PLAY]** vendredi, samedi, dimanche
- **[PLAY]** aujourd'hui — today
- **[PLAY]** demain — tomorrow
- **[PLAY]** le lundi — on Mondays
- **[PLAY]** lundi prochain — next Monday
- **[PLAY]** Je travaille le samedi. — I work on Saturdays.

**Meaning and use**
Days of the week are not capitalized in French. Use **le** before a day to express a regular activity: **le lundi** means every Monday / on Mondays. Without **le**, a day can refer to a particular day depending on context.

**Mini-dialogue [PLAY ALL]**
- A: Tu étudies le samedi ?
- B: Non, j'étudie le lundi et le mercredi.
- A: Et dimanche ?
- B: Je me repose.

**Practice**
1. Which day comes after mercredi?
2. Complete: `Je travaille ______ vendredi.` (every Friday)
3. Translate: “tomorrow”.

**Answer key:** 1. jeudi 2. le 3. demain.

**Independent task:** Describe your weekly schedule using at least four days.

**Completion criteria:** Names all seven days and distinguishes a regular weekly activity.

## Lesson 04 — Frequency and Free Time
**ID:** `a1-u04-l04`

**Can-do goals**
- Say how often you do an activity.
- Describe simple free-time habits.

**Core language**
- **[PLAY]** toujours — always
- **[PLAY]** souvent — often
- **[PLAY]** parfois — sometimes
- **[PLAY]** rarement — rarely
- **[PLAY]** jamais — never
- **[PLAY]** le week-end — at the weekend
- **[PLAY]** Je lis souvent. — I often read.
- **[PLAY]** Je ne travaille jamais le dimanche. — I never work on Sundays.

**Meaning and use**
Frequency adverbs usually appear after the conjugated verb: **Je travaille souvent.** In a basic negative sentence, **ne… jamais** surrounds the verb: **Je ne travaille jamais.** English word order is not always identical, so learn the French position as a phrase pattern.

**Mini-dialogue [PLAY ALL]**
- A: Tu fais du sport le week-end ?
- B: Oui, je joue souvent au tennis.
- A: Tu regardes la télévision ?
- B: Rarement.

**Practice**
1. Put in order: `souvent / Je / lis`.
2. Complete: `Je ne travaille ______ le dimanche.` (never)
3. Which means “sometimes”: `parfois` / `toujours`?

**Answer key:** 1. Je lis souvent. 2. jamais 3. parfois.

**Independent task:** Write five sentences about how often you do different activities.

**Unit review:** Describe a weekday and a weekend day, including times and frequency words.

---

# Unit 05 — Likes, Dislikes & Hobbies
**Unit ID:** `a1-u05`  
**Communicative outcome:** The learner can express preferences and talk about simple leisure activities.

## Lesson 01 — Saying What You Like
**ID:** `a1-u05-l01`

**Can-do goals**
- Express likes and dislikes.
- Name familiar activities and interests.

**Core language**
- **[PLAY]** J'aime la musique. — I like music.
- **[PLAY]** J'adore le cinéma. — I love the cinema.
- **[PLAY]** Je n'aime pas le sport. — I don't like sports.
- **[PLAY]** Je déteste attendre. — I hate waiting.
- **[PLAY]** aimer — to like
- **[PLAY]** adorer — to love
- **[PLAY]** préférer — to prefer
- **[PLAY]** les jeux vidéo — video games

**Meaning and use**
When **aimer** expresses a general preference, it is commonly followed by a definite article: **J'aime la musique**, not a bare noun. Before another verb, use the infinitive: **J'aime danser.** The negative **ne… pas** surrounds the conjugated verb.

**Mini-dialogue [PLAY ALL]**
- A: Tu aimes la musique ?
- B: Oui, j'adore la musique. Et toi ?
- A: J'aime le cinéma, mais je n'aime pas les jeux vidéo.

**Practice**
1. Complete: `J'aime ______ musique.` 
2. Make negative: `J'adore le sport.`
3. Choose: `J'aime danser` / `J'aime danse`.

**Answer key:** 1. la 2. Je n'adore pas le sport. 3. J'aime danser.

**Independent task:** Write three things you like and two things you do not like.

**Completion criteria:** Uses aimer/adorer and a basic negative accurately.

## Lesson 02 — Hobbies and Activities
**ID:** `a1-u05-l02`

**Can-do goals**
- Talk about common hobbies.
- Ask someone what they do in their free time.

**Core language**
- **[PLAY]** Qu'est-ce que tu aimes faire ? — What do you like doing?
- **[PLAY]** J'aime lire. — I like reading.
- **[PLAY]** Je joue au football. — I play football.
- **[PLAY]** Je fais du vélo. — I ride a bike.
- **[PLAY]** Je regarde des films. — I watch films.
- **[PLAY]** Je cuisine. — I cook.
- **[PLAY]** Je danse. — I dance.
- **[PLAY]** pendant mon temps libre — in my free time

**Meaning and use**
French commonly uses **jouer à** for many games and sports, and **faire de** for many activities: **jouer au tennis**, **faire du vélo**. The article contracts with **à** and **de** in common forms: **à + le = au**, **de + le = du**.

**Mini-dialogue [PLAY ALL]**
- A: Qu'est-ce que tu aimes faire pendant ton temps libre ?
- B: J'aime cuisiner et regarder des films.
- A: Tu fais du sport ?
- B: Oui, je fais du vélo.

**Practice**
1. Complete: `Je joue ______ tennis.` 
2. Complete: `Je fais ______ vélo.`
3. Translate: “I like reading.”

**Answer key:** 1. au 2. du 3. J'aime lire.

**Independent task:** Ask and answer about three hobbies in a short exchange.

**Completion criteria:** Uses an infinitive after aimer and chooses common jouer à / faire de patterns.

## Lesson 03 — Preferences and Choices
**ID:** `a1-u05-l03`

**Can-do goals**
- Compare two simple options.
- Say what you prefer and ask another person's preference.

**Core language**
- **[PLAY]** Tu préfères le thé ou le café ? — Do you prefer tea or coffee?
- **[PLAY]** Je préfère le thé. — I prefer tea.
- **[PLAY]** Je préfère rester à la maison. — I prefer staying at home.
- **[PLAY]** plutôt — rather
- **[PLAY]** les deux — both
- **[PLAY]** aucun / aucune — neither / none
- **[PLAY]** Ça dépend. — It depends.

**Meaning and use**
Use **préférer** to express a choice. To present two options, French commonly uses **ou** (“or”). **Les deux** means both. At this level, focus on short preference statements rather than complex comparisons.

**Mini-dialogue [PLAY ALL]**
- A: Tu préfères le thé ou le café ?
- B: Je préfère le café. Et toi ?
- A: Les deux ! Ça dépend du jour.

**Practice**
1. Complete: `Tu préfères le thé ______ le café ?`
2. Translate: “I prefer staying at home.”
3. What does `les deux` mean?

**Answer key:** 1. ou 2. Je préfère rester à la maison. 3. both.

**Independent task:** Make three “A or B?” questions and answer each with a preference.

**Completion criteria:** Asks a choice question and gives a clear preference.

## Lesson 04 — Inviting Someone to an Activity
**ID:** `a1-u05-l04`

**Can-do goals**
- Make a simple invitation.
- Accept or decline politely.

**Core language**
- **[PLAY]** Tu veux aller au cinéma ? — Do you want to go to the cinema?
- **[PLAY]** On va au café ? — Shall we go to the café?
- **[PLAY]** Oui, avec plaisir ! — Yes, gladly!
- **[PLAY]** Bonne idée ! — Good idea!
- **[PLAY]** Désolé, je ne peux pas. — Sorry, I can't. (masculine speaker)
- **[PLAY]** Désolée, je ne peux pas. — Sorry, I can't. (feminine speaker)
- **[PLAY]** Une autre fois. — Another time.

**Meaning and use**
**On** is widely used in everyday French to mean “we” in conversational speech. **Tu veux… ?** is a direct but common informal invitation. A short polite refusal can include an apology and an alternative.

**Mini-dialogue [PLAY ALL]**
- A: Tu veux aller au cinéma samedi ?
- B: Bonne idée ! À quelle heure ?
- A: À dix-huit heures.
- B: Avec plaisir !

**Practice**
1. Choose an acceptance: `Avec plaisir !` / `Je ne peux pas.`
2. Complete: `On ______ au café ?`
3. Write a polite refusal using `Désolé(e)`.

**Answer key:** 1. Avec plaisir ! 2. va 3. Example: Désolé, je ne peux pas. Une autre fois ?

**Independent task:** Write a short invitation, an acceptance, and a polite refusal.

**Unit review:** Talk about hobbies, preferences, and invite someone to do one activity.

---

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
