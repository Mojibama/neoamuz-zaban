/** The provider the app uses today. Another one replaces this line, not any lesson. */
import type { HandoffProvider } from "@/platform/ai/provider";
import { CHAT_APP, chatGpt } from "./chatgpt";

type AppLauncher = { openUrl: (options: { url: string }) => Promise<{ completed: boolean }> };

/** Present only inside the phone app, when it was built with the launcher plugin. */
const launcher = () => (window as unknown as { Capacitor?: { Plugins?: { AppLauncher?: AppLauncher } } }).Capacitor?.Plugins?.AppLauncher;

async function copy(text: string) {
  if (!navigator.clipboard) return false;
  await navigator.clipboard.writeText(text);
  return true;
}

export const assistant: HandoffProvider = chatGpt({
  online: () => navigator.onLine !== false,
  copy,
  openApp: () => launcher()?.openUrl({ url: CHAT_APP }).then((r) => r.completed) ?? null,
  openWeb: (url) => void window.open(url, "_blank", "noreferrer"),
});
