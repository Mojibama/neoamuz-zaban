# NeoAmuz Zaban — A1 Curriculum Alignment Map

**Course version:** 1.6.7  
**Methodology:** Audio-first, communication-led, gradually balanced  
**Coverage:** 15 units / 60 lessons

This document maps the existing curriculum to the Learning Methodology. It distinguishes existing content from work still required in the activity/UI layer. It does not claim that every skill is already implemented as a measurable exercise.

## 1. Baseline audit

The source course on the working branch contains:
- 15 units and 60 lessons;
- a short Reading passage in each of the 60 lessons;
- dialogue content in each of the 60 lessons;
- English Connection in 48 lessons (Units 01–12); the 12 lessons in Units 13–15 were missing it and are added in course version 1.6.7;
- Basic grammar content in all lessons, with Advanced enrichment where authored;
- 156 existing exercises: 130 typed, 8 choice and 18 open-response items.

Important distinction:
- A dialogue is useful source material for listening and speaking, but it is not by itself a listening or speaking assessment.
- A Reading passage is not a listening activity.
- A typed answer is not evidence of spoken production.
- The current exercise inventory has no explicit listening or speaking exercise type. Audio-first practice can use phrase/dialogue playback and oral learner actions, but a structured, independently checkable listening/speaking exercise layer remains future work.
- Speech playback is available; speech recognition and automatic pronunciation assessment are not supported.
- The existing supplementary four-slide sequence (Listen and recognize → Speak and use it → Notice the grammar → Read and write) is present for the 20 lessons in Units 01–05. The curriculum sequence for Units 06–12 already begins with listening-oriented language work. Units 13–15 previously began with reading and are reordered in version 1.6.7.

## 2. Course-wide progression

| Units | Unit | Communicative progression | Methodology alignment |
| --- | --- | --- | --- |
| 01 | First Contact | Greetings, introductions and a first exchange | Establish listening and spoken response before spelling and written review |
| 02 | Personal Information | Names, languages, origin, spelling and personal details | Hear and say personal information; use the form task as a later literacy application |
| 03 | Family & People | Identify, describe and ask about familiar people | Listen to descriptions, respond orally, then read/write short descriptions |
| 04 | Daily Life & Time | Routines, times, meals and sleep | Hear routine phrases and times; answer orally before written time practice |
| 05 | Likes, Dislikes & Hobbies | Express preferences and talk about activities | Build short spoken exchanges around familiar interests, then read/write preferences |
| 06 | Food & Drinks | Identify food, order and express quantities | Practise listening to orders and spoken requests before menu and written tasks |
| 07 | Home & Living | Describe rooms, objects and locations | Listen to descriptions and location clues; produce short spoken descriptions |
| 08 | City & Directions | Places, locations, directions and transport | Listen to route instructions and respond; use maps/signs and short written directions |
| 09 | Shopping & Prices | Ask for products, prices, sizes and payment | Listen for prices and quantities; practise spoken buyer–seller exchanges before written details |
| 10 | Ability, Needs & Requests | Express ability, needs, permission and ask for help | Prioritise listening to requests/instructions and producing polite spoken responses |
| 11 | Weather, Seasons & Clothes | Describe conditions and choose suitable clothing | Integrate spoken descriptions with weather reports, labels and short written choices |
| 12 | Plans, Invitations & Everyday Interaction | Talk about plans, arrangements and invitations | Sustain short exchanges; integrate messages and simple written arrangements |
| 13 | Work, Study & Everyday Services | Jobs, education, workplace tasks and services | Reordered to listen → speak → read → write; English Connection added |
| 14 | Health, Body & Basic Needs | Body parts, symptoms, explaining a problem and asking for help | Prioritise understanding simple spoken questions and explaining a basic problem; English Connection added |
| 15 | Travel, Accommodation & Public Information | Transport, tickets, hotels, signs and announcements | Listen to practical information before reading timetables/signs; practise spoken service exchanges; English Connection added |

## 3. Changes included in version 1.6.7

### Unit 13 — Work, Study & Everyday Services

- Main sequence now starts with listening to useful expressions and identifying key information.
- Speaking and a short situational exchange precede the reading-first stage.
- Reading is used to connect written forms with already-heard language.
- Writing is a short practical response.
- English Connection is added to all four lessons:
  - Jobs and Occupations — French profession statements commonly use être + profession without the indefinite article (Je suis médecin), unlike the usual English “I am a doctor”.
  - School, Study and Classroom Language — connect familiar study/classroom vocabulary and the use of simple French question patterns with their English functions.
  - Workplace and Simple Daily Tasks — compare the basic subject–verb–complement order in simple work statements.
  - Asking for Basic Information and Services — connect s'il vous plaît with “please” and notice how polite requests are framed in French.

### Unit 14 — Health, Body & Basic Needs

- Main sequence now starts with spoken body and symptom language.
- Learners listen for the body part or symptom, practise saying a simple problem, then read and write a short practical description.
- English Connection is added to all four lessons:
  - Parts of the Body — compare French avoir mal à + body part with natural English expressions such as “my … hurts”.
  - Simple Symptoms and Pain — compare J'ai de la fièvre with “I have a fever”; do not transfer English adjective patterns mechanically.
  - Explaining a Basic Health Problem — connect Je ne me sens pas bien with “I don't feel well” and notice the French negative frame ne … pas.
  - Understanding Simple Questions and Asking for Help — compare Vous pouvez m'aider ? with “Can you help me?” and the use of polite vous.

### Unit 15 — Travel, Accommodation & Public Information

- Main sequence now starts with spoken travel information, not a written passage.
- Learners listen for destinations, platforms, times, booking details and announcements before reading practical text.
- Speaking is practised through short information and service exchanges; writing remains a short practical response.
- English Connection is added to all four lessons:
  - Transport and Stations — recognise gare as “train station”; do not assume English “station” always maps one-to-one.
  - Tickets, Times and Travel Information — compare un billet pour Lyon with “a ticket to Lyon”; focus on the destination function of pour.
  - Hotels and Basic Accommodation — compare J'ai une réservation with “I have a reservation”, using avoir for possession.
  - Understanding Signs, Announcements and Public Information — recognise sortie as “exit”; warn that English “sortie” has a different specialised meaning.

## 4. Implementation status and remaining boundary

Version 1.6.7 updates the course content source and generated course data for:
- the audio-first sequence of Units 13–15;
- the missing English Connection notes in Units 13–15;
- the course version marker.

The lesson UI has now also been aligned with the first two steps of the methodology:

1. **Listen first:** Main Learning begins with phrase and dialogue playback. French text and English glosses are hidden initially and can be revealed after listening.
2. **Speak from the start:** a short spoken-production warm-up follows. Learners repeat an expression, try to say it again without reading, and personalise it. The “I practised” control is a local self-check, not an audio recording or verified speaking assessment.
3. **Read after listening and speaking:** in the standard lesson flow, the independent Reading card now follows the listening and speaking warm-up rather than appearing first.
4. **AI handoffs:** existing skill-specific AI practice remains optional. A separate Integrated Practice destination is now available from every lesson, with Guided Practice, Independent Challenge and Final Assessment stages using dedicated provider-independent prompt modes.
5. **Dedicated Listen activity:** it reuses the hidden-first listening card so learners are not shown the transcript before playback.

The existing four-stage special flow for Units 01–05 is preserved. If its authored first two slides are not already listening and speaking, the same two warm-up cards are inserted before the authored slides.

The following capabilities are **not** implemented by these UI changes:
- recorded/native-speaker audio assets; current playback uses the device speech engine and voice quality may vary;
- structured listening-comprehension questions that verify details heard from playback;
- microphone capture, speech recognition, transcript analysis or automatic pronunciation scoring;
- automatic import of ChatGPT conversation or writing feedback into app progress;
- a new skill-specific assessment engine.

The following remain implementation/audit work:
1. Add explicit listening comprehension tasks that require information heard from playback, not merely reading the transcript.
2. Expand speaking beyond repetition and learner self-report into guided spoken production and optional AI interaction.
3. Add integrated practice that combines skills without making every item artificially multi-skill.
4. Keep external AI practice optional and never block core lesson completion.
5. Record skill-specific evidence only when the corresponding skill is genuinely practised and measured.

## 5. Validation checklist for the next stage

- [ ] All 15 units and 60 lessons remain present.
- [ ] Existing lesson and section IDs remain unchanged.
- [ ] All 60 Reading passages remain present.
- [ ] All 60 dialogue records remain present.
- [ ] English Connection exists in all 60 lessons.
- [ ] Units 13–15 have an audio-first main learning sequence.
- [ ] Basic remains independently sufficient; Advanced remains optional.
- [ ] No new unsupported exercise types or pronunciation claims are introduced.
- [ ] Builder output matches the authored expansion source.
- [ ] Run content checks, unit tests, typecheck and production build only after the methodology/content review is accepted.
