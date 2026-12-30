/** Speech in the target language of the active path. This is playback, not pronunciation checking. */
import { language } from "@/core/languages/registry";
import { activeProgress, useProgress } from "@/lib/progress";
import { engineAvailable, engineSpeak, engineStop } from "@/lib/speech-engine";

function clean(text: string) {
  return text.replace(/\s\/\s/g, ", ").replace(/\(e\)/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim();
}

export function speechSettings(code?: string) {
  const state = useProgress.getState();
  return { lang: language(code ?? activeProgress(state).target).ttsLang, rate: state.profile.speechRate };
}

export const canSpeak = engineAvailable;

let run = 0;
export function stopSpeaking() {
  run += 1;
  try {
    engineStop();
  } catch {
    // Nothing is playing.
  }
}

/** code is a language of the registry; by default the one being learned. */
export function speak(text: string, code?: string, onError?: () => void) {
  if (!clean(text)) return;
  // A missing voice or a failing engine must never take the lesson down with it.
  try {
    stopSpeaking();
    engineSpeak(clean(text), { ...speechSettings(code), onError });
  } catch {
    onError?.();
  }
}

export function speakSequence(lines: string[], onIndex: (index: number) => void) {
  stopSpeaking();
  const mine = run;
  const settings = speechSettings();
  const step = (i: number) => {
    if (mine !== run) return;
    if (i >= lines.length) return onIndex(-1);
    onIndex(i);
    const failed = () => mine === run && onIndex(-1);
    try {
      engineSpeak(clean(lines[i] ?? ""), { ...settings, onEnd: () => step(i + 1), onError: failed });
    } catch {
      failed();
    }
  };
  step(0);
  return () => {
    stopSpeaking();
    onIndex(-1);
  };
}
