/**
 * The device's speech synthesis. The Android build replaces this file with a native version,
 * so keep the exports the same (see .github/workflows/build-apk.yml).
 */
export type SpeakOptions = { lang: string; rate: number; onEnd?: () => void; onError?: () => void };

const supported = () => typeof window !== "undefined" && "speechSynthesis" in window;
export const engineAvailable = supported;

/** Some devices write fr_FR. */
const tag = (value: string) => value.toLowerCase().replace(/_/g, "-");
const primary = (value: string) => tag(value).split("-")[0];

function findVoice(lang: string) {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => tag(v.lang) === tag(lang)) ?? voices.find((v) => primary(v.lang) === primary(lang)) ?? null;
}

export function engineSpeak(text: string, { lang, rate, onEnd, onError }: SpeakOptions) {
  if (!supported()) return onError?.();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = lang;
  line.rate = rate;
  const voice = findVoice(lang);
  if (voice) line.voice = voice;
  if (onEnd) line.onend = onEnd;
  if (onError) line.onerror = onError;
  window.speechSynthesis.speak(line);
}

export function engineStop() {
  if (supported()) window.speechSynthesis.cancel();
}

/** null when the device has not said which voices it has. */
/** Whether this platform can open the operating system TTS voice installer. */
export const engineCanInstallVoice = () => false;

/** Web browsers cannot launch the operating system voice installer. */
export async function engineInstallVoice(): Promise<boolean> {
  return false;
}

export async function voiceAvailable(lang: string): Promise<boolean | null> {
  if (!supported()) return false;
  let voices = window.speechSynthesis.getVoices();
  // Some browsers populate their voice list asynchronously after the page loads.
  if (!voices.length) {
    voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.speechSynthesis.removeEventListener("voiceschanged", finish);
        resolve(window.speechSynthesis.getVoices());
      };
      window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
      window.setTimeout(finish, 1500);
    });
  }
  if (!voices.length) return null;
  return Boolean(findVoice(lang));
}
