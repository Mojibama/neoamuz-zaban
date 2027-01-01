# NeoAmuz — Learning Philosophy & Curriculum Design Principles

**Status:** Project-wide design standard  
**Applies to:** NeoAmuz Zaban and future language-learning products built on the same learning model  
**Current reference course:** English → French, CEFR A1  
**Purpose:** Preserve the educational rationale, content-authoring rules, learner journey and reusable principles behind the product. This document can inform both public project communication and the creation of future language courses.

---

## 1. Product idea

NeoAmuz is built around a simple idea: language learning should lead to the ability to understand and communicate in real situations, not merely to memorise grammar rules or vocabulary lists.

NeoAmuz Zaban applies this idea through a structured, progressive learning journey. Learners encounter useful language in context, hear it, understand it, practise using it, notice how it works, and gradually apply it across listening, speaking, reading and writing.

The course should feel like a guided path. The learner is not expected to study a large grammar and vocabulary reference before beginning a lesson. New language is introduced when it becomes useful in the learning sequence; complete reference content remains available for review.

## 2. Core educational principles

1. **Communication before rule memorisation.** Organise learning around what learners need to understand and do in real-life situations. Grammar and vocabulary support those outcomes.
2. **Meaningful context first.** Introduce new language through a situation, dialogue, message or practical task before explaining its form in detail.
3. **Listening and speaking from the beginning.** Learners should hear and attempt to use the target language from the earliest lessons. Do not postpone speaking until grammar study is complete.
4. **Audio-first where appropriate.** When an activity is designed around spoken language, let learners listen before revealing the full transcript. Do not confuse seeing a dialogue with understanding it by ear.
5. **Progressive literacy.** Reading and writing are present from the beginning, but their complexity and instructional weight grow with the learner. They should reinforce and extend language already encountered.
6. **Learn inside the lesson.** The main lesson sequence teaches the content step by step. Pre-reading the complete grammar and vocabulary reference is not a prerequisite.
7. **Active retrieval and production.** Include opportunities to recall language, answer questions, personalise examples, build sentences and produce meaningful responses. Recognition-only exercises are insufficient as the whole learning experience.
8. **Skills serve communicative outcomes.** Listening, speaking, reading and writing are distinct skills, but practical tasks may combine them naturally. Do not force every activity to test all skills at once.
9. **English as a learning bridge in the current course.** For English-speaking learners of French, concise English Connections can highlight useful similarities, differences and likely transfer errors. English is a scaffold, not a substitute for French exposure.
10. **Basic is a complete core path.** Basic contains the essential outcomes required by the course level. Advanced provides optional enrichment and must not contain prerequisites needed to progress through the core course.
11. **Assessment follows the objective.** Assess what the learner was actually taught and what the activity can genuinely observe. Do not claim evidence for a skill based on an unrelated response.
12. **Progress should be transparent and supportive.** Show learners where they are, what they have completed and what they can do next. Use assessment to guide practice, not to create unnecessary barriers.

## 3. The learning journey

The course has the following hierarchy:

```text
Course
└── Unit
    ├── Lesson
    │   ├── Section-based Learning
    │   │   ├── Learning slides in a designed sequence
    │   │   └── Section Assessment
    │   ├── Lesson Content (reference)
    │   │   ├── Grammar: Basic / Advanced
    │   │   ├── New Words: Basic / Advanced
    │   │   └── Expressions and other lesson reference material
    │   └── Integrated Practice
    │       ├── Guided Practice
    │       ├── Independent Challenge
    │       └── Final Assessment
    └── Unit Assessment
```

### 3.1 Section-based Learning

This is the primary teaching path. Learners move through a sequence of focused slides; they do not choose an arbitrary order such as starting with grammar and skipping listening.

A typical section may include:

1. **Listen first:** encounter the target language through audio or a spoken situation.
2. **Recognise meaning:** understand key phrases, vocabulary, speaker intention or context.
3. **Listening check:** answer questions that require information heard, when the content and available audio support a valid check.
4. **Speak and repeat:** practise useful expressions aloud.
5. **Retrieve and personalise:** attempt to say or adapt the language without relying on the displayed model.
6. **Notice the language:** explain relevant vocabulary, grammar, usage or a language contrast at the point it becomes useful.
7. **Read and connect:** read the dialogue or a related short text and connect written forms with previously encountered meaning and sound.
8. **Write, where appropriate:** produce a short, level-appropriate written response.
9. **Section Assessment:** check the section's stated learning objectives.

This is a flexible instructional pattern, not a mandatory fixed number of slides. Combine or split steps when the lesson objective requires it. Do not add empty slides merely to satisfy a template. A section may use a different order when there is a clear pedagogical reason.

### 3.2 Lesson Content is a reference, not a prerequisite

Every lesson also exposes its reference material directly:

- Grammar, divided into Basic and optional Advanced.
- New Words, divided into Basic and optional Advanced.
- Expressions and other relevant reference content.

Learners can open this material from the lesson without first completing the slide sequence. The reference area supports lookup, deliberate study and review; it does not replace the guided learning path.

Essential Basic explanations should also appear in the relevant learning sequence at the moment they are needed. Do not make learners leave the lesson flow and study the entire grammar page before they can understand the activity.

### 3.3 Integrated Practice

Integrated Practice becomes available after the required Section-based Learning for that lesson has been completed. It is a separate application layer, not a replacement for teaching the new content.

Its stages are:

- **Guided Practice:** combine relevant skills with prompts, structure and support.
- **Independent Challenge:** apply the lesson language to a fresh but level-appropriate situation without being shown the answer first.
- **Final Assessment:** review performance against the lesson's stated core objectives using only evidence actually collected.

The task should promote transfer to a practical situation, not merely repeat the same examples from the learning slides.

External AI practice is optional. It must not be a prerequisite for the learner to continue to the next core lesson.

## 4. Interactive Roadmap: learner-facing rules

The Roadmap is the visual map of the course and the learner's main progress overview. Lessons appear as cards arranged along a connected path.

### 4.1 Lesson card behaviour

- The learner's current or selected lesson has one expanded status panel.
- Changing the selected lesson moves the expanded panel to the newly selected card and closes the previous panel.
- The panel displays the lesson state, Section-based Learning progress, Integrated Practice availability/status and the most relevant next action.
- Only the active card needs an expanded panel; other cards remain compact so the path stays readable.

### 4.2 Two distinct card actions

- **Select the lesson card body:** open that lesson's Lesson Content reference area (Grammar, New Words, Expressions). This is a direct reference action, not the Start action.
- **Select the panel's primary action:** enter or resume the next step in the learning journey (Start, Continue Learning, Start Integrated Practice, Continue Practice, or Review).

Lesson Content remains accessible from the card even when the learner has not started the lesson or the lesson's learning sequence is not yet available.

### 4.3 Lesson states and actions

| State | Panel information | Primary action |
| --- | --- | --- |
| Not Started | No learning activity completed | Start |
| Section-based In Progress | Current section and slide progress | Continue Learning |
| Section-based Completed | Core section sequence complete; Integrated Practice available | Start Integrated Practice |
| Integrated Practice In Progress | Practice stage and learner-confirmed progress | Continue Practice |
| Core Lesson Completed | Required Section-based Learning complete; optional practice status shown separately | Review Lesson |

The Roadmap must distinguish core lesson completion from optional Integrated Practice completion. A learner must not be blocked from the next core lesson because they did not use an external AI service or did not self-confirm an optional practice stage.

### 4.4 Progression and unlocking

- Section slides are presented in their authored instructional order. Learners may revisit earlier slides.
- Completing the required Section-based Learning unlocks Integrated Practice for that lesson.
- Completing the required Section-based Learning also completes the core lesson and allows progression to the next core lesson, subject to the course's defined prerequisites.
- Integrated Practice remains available for later completion and review, but does not gate the core course.
- Advanced content is optional and never gates core lesson or unit progression.
- Unit assessments and any course-level prerequisites are defined explicitly in the learning path; they must not be inferred from optional activities.

## 5. Assessment and evidence principles

Assessment is attached to learning objectives, not added as generic quiz volume.

For each objective, content authors should define:

- **Objective:** what the learner should be able to understand or do.
- **Input:** what the learner hears, reads or is asked to respond to.
- **Expected evidence:** what observable response demonstrates the objective.
- **Assessment method:** how the response can be checked reliably.
- **Feedback:** what the learner should do after an incorrect or incomplete response.

Use native in-app checks for objectively checkable tasks such as multiple choice, matching, ordering, short typed answers, listening comprehension and reading comprehension, where the answer key is reliable.

Use learner self-report only for actions the app cannot observe, and label it honestly. For example, a learner marking that they practised speaking is not proof of correct pronunciation or successful spoken production.

Do not claim that the app records, recognises, analyses or scores speech unless those capabilities are actually implemented and validated. A typed answer is not speaking evidence; reading a transcript is not listening evidence.

Assessment results should remain objective-specific where possible. Avoid reducing a learner's performance to one score that hides which skills were demonstrated.

## 6. AI boundary and learner-controlled handoff

NeoAmuz Zaban does **not** call an AI model through an API. There is no AI API dependency in the learning or assessment engine.

When an activity benefits from open-ended AI interaction, the app may prepare a provider-independent prompt containing the relevant lesson context and instructions. The learner chooses to open or copy that prompt into ChatGPT (or another assistant) using their own account.

The app:
- owns the curriculum, lesson content, learning sequence, native exercises and local progress;
- prepares prompts and relevant context for optional external practice;
- does not operate or pay for an AI API;
- does not observe the external conversation or automatically import its result;
- must not mark externally completed work as verified unless the learner explicitly self-reports it, in which case it remains self-reported.

The core learning path and its native assessments must remain usable without an external AI service. Prompt content must remain independent of any single AI provider.

## 7. Designing future language courses

The educational model is reusable, but language content must not be copied mechanically from French.

When adding a new language or language pair:

1. **Define the learning direction.** Identify the learner's source language and target language. Explanations and translations should use the configured source language; target-language exposure and practice remain central.
2. **Start from communicative outcomes.** Define what learners should understand and do at each level using an appropriate proficiency framework and real-life situations.
3. **Build a concept inventory.** Identify reusable communicative concepts such as greeting, introducing oneself, asking for directions, expressing needs, ordering food or describing routines.
4. **Map target-language realisations.** Determine how the new target language actually expresses each concept. One concept may have several realisations; one grammatical structure may serve several concepts.
5. **Respect language-specific structure.** Do not assume French grammar, word order, gender, articles, tense systems, politeness, pronunciation, scripts or spelling patterns apply to another language.
6. **Adapt the skill sequence.** Keep the communication-led and progressive principles, but choose the right order and balance for the language, script, learner group and level. Audio-first is a guiding default where useful, not an inflexible rule.
7. **Design pronunciation and listening deliberately.** Identify the relevant sound contrasts, stress, rhythm, tones or prosody where applicable. Use appropriate audio and do not claim assessment beyond the available evidence.
8. **Build vocabulary in context.** Select useful, level-appropriate words and expressions linked to lesson objectives. Include grammatical information only where relevant to the target language.
9. **Use source-language connections carefully.** Explain helpful similarities and warn about likely transfer errors between the learner's source language and the target language. Do not assume English-specific explanations will fit every learner.
10. **Separate core and enrichment.** Essential outcomes belong in Basic; Advanced is optional and must not become a hidden prerequisite.
11. **Create assessments for the new language.** Exercise types, answer normalisation, accepted variants, writing conventions and pronunciation criteria must be adapted to the language.
12. **Validate with fluent expertise.** Review naturalness, grammar, vocabulary, examples, audio, cultural context and assessment keys before publishing.

The reusable asset is the learning model and content structure—not the French-specific sequence of words, grammar explanations or examples.

## 8. Content authoring checklist

Before publishing a unit, lesson or section, confirm:

- [ ] The lesson has a clear, practical communicative objective.
- [ ] New language appears in a meaningful context.
- [ ] Listening and speaking are included from an appropriate early point.
- [ ] The learner can understand and practise the new content inside the lesson flow.
- [ ] Grammar and vocabulary reference material is accessible without being a prerequisite.
- [ ] Basic contains all essential level outcomes.
- [ ] Advanced is optional enrichment only.
- [ ] Reading and writing are included at an appropriate level and position.
- [ ] Every assessment maps to an explicit objective and valid evidence.
- [ ] The lesson practises transfer to a realistic situation.
- [ ] Any source-language comparison is accurate and useful.
- [ ] No unsupported claim is made about speech recognition, pronunciation scoring or automated AI evaluation.
- [ ] The lesson fits the progression and prerequisite rules of its learning path.

## 9. Public-facing project description

NeoAmuz is a language-learning project built around practical communication and progressive skill development. Instead of asking learners to memorise long lists of grammar rules before using a language, NeoAmuz introduces language through meaningful situations and a guided learning path. Learners listen, understand, speak, notice patterns, read and write as their abilities develop. Each lesson combines structured learning with practical application, while clear progress tracking helps learners understand where they are and what comes next.

The underlying learning model is designed to be reusable across languages. Each new course adapts the content, explanations, examples, pronunciation work and assessments to the specific target language and the learner's source language, while preserving the same communication-led educational principles.
