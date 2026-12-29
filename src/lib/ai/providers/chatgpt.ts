/**
 * Everything specific to ChatGPT. The learner uses their own account: no key, no API, no cost to
 * the app, and nothing is sent or read by the app.
 */
import type { HandoffProvider } from "../../../platform/ai/provider.ts";

export const CHAT_URL = "https://chatgpt.com/";
export const CHAT_APP = "com.openai.chatgpt";
/** Longer links fail. A longer prompt is left out of the link entirely, never cut. */
export const MAX_QUERY = 6000;

export function chatLink(text: string) {
  const query = encodeURIComponent(text);
  const fits = Boolean(text) && query.length <= MAX_QUERY;
  return { url: fits ? `${CHAT_URL}?q=${query}` : CHAT_URL, inLink: fits };
}

export type ChatEnvironment = {
  online: () => boolean;
  /** Resolves to false when the text could not be put on the clipboard. */
  copy: (text: string) => Promise<boolean>;
  /** null outside the phone app. */
  openApp: () => Promise<boolean> | null;
  openWeb: (url: string) => void;
};

export function chatGpt(env: ChatEnvironment): HandoffProvider {
  return {
    id: "chatgpt",
    name: "ChatGPT",
    kind: "handoff",
    cost: "learner-account",
    needsNetwork: true,
    async send({ text }) {
      // Started before anything is awaited, so the browser still sees the learner's tap.
      const copying = env.copy(text).catch(() => false);
      if (!env.online()) return { opened: "none", copied: await copying, inLink: false, offline: true };
      const link = chatLink(text);
      const web = () => {
        env.openWeb(link.url);
        return { opened: "web" as const, inLink: link.inLink };
      };
      let where: { opened: "app" | "web" | "none"; inLink: boolean };
      try {
        const app = env.openApp();
        if (!app) where = web();
        else where = (await app.catch(() => false)) ? { opened: "app", inLink: false } : web();
      } catch {
        where = { opened: "none", inLink: false };
      }
      return { ...where, copied: await copying, offline: false };
    },
  };
}
