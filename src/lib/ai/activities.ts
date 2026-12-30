/** What can be practised, written for any capable assistant. */
export const AI_ACTIVITIES = {
  conversation: "Interactive conversation",
  review: "Lesson review",
  grammar: "Grammar explanation",
  vocabulary: "Vocabulary practice",
  correction: "Error correction",
  roleplay: "Role-play",
  speaking: "Listening and speaking practice",
  assessment: "Adaptive assessment",
  compare: "Compare and explain",
  exercises: "Personalised exercises",
  writing: "Writing practice",
} as const;
export type AiActivity = keyof typeof AI_ACTIVITIES;

export const TASKS: Record<AiActivity, (target: string) => string> = {
  conversation: (t) => `Hold a short conversation with me in ${t} about this lesson. Ask one question at a time and wait for my answer.`,
  review: () => "Review this lesson with me: ask me to recall the main points, one at a time, then give me practice.",
  grammar: () => "Explain the concept of this lesson and compare how my two languages express it, then check my understanding.",
  vocabulary: (t) => `Practise the listed words with me in ${t} sentences, one word at a time.`,
  correction: (t) => `Ask me to write sentences in ${t} about this lesson and correct each one.`,
  roleplay: (t) => `Role-play a situation in ${t} that needs this lesson. Stay in character and keep your turns short.`,
  speaking: (t) => `Practise listening and speaking in ${t} with me. I may use voice input; say clearly if you cannot judge pronunciation from what you receive.`,
  compare: (t) => `Compare how ${t} and my source language express the ideas of this lesson, with examples, then check my understanding.`,
  exercises: (t) => `Write short ${t} exercises that target my mistakes and weak points in this lesson, one at a time.`,
  writing: (t) => `Give me a short, realistic writing task in ${t} based on this lesson. Let me write first, then correct my text and explain the corrections in my source language.`,
  assessment: () => "Test me with questions that get easier or harder according to my answers, one at a time, then summarise what to study.",
};
