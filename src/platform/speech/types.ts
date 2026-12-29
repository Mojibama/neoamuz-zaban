/**
 * Three separate abilities. Only the first exists (lib/speech.ts over lib/speech-engine.ts).
 * Neither playback nor a language model can judge pronunciation; that needs its own evaluator.
 */
export type TextToSpeech = {
  speak(text: string, options: { lang: string; rate: number; onEnd?: () => void; onError?: () => void }): void;
  stop(): void;
  /** null when the device does not say. */
  voiceAvailable(lang: string): Promise<boolean | null>;
};

export type SpeechToText = {
  available(lang: string): Promise<boolean>;
  listen(lang: string, signal?: AbortSignal): Promise<{ transcript: string; confidence?: number }>;
};

export type PronunciationAssessor = {
  assess(recording: Blob, expected: string, lang: string): Promise<{ score: number; notes: string[] }>;
};
