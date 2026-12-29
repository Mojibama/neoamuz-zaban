/**
 * The boundary to whatever runs an AI. Nothing here knows about lessons or languages, so other
 * NeoAmuz products can use it. A provider receives finished instructions as plain text.
 */
export type AiRequest = { text: string };

/** Who pays differs by kind, so usage limits must never treat them as one feature. */
export type AiCost = "learner-account" | "application-paid" | "device";

type Common = { id: string; name: string; cost: AiCost; needsNetwork: boolean };

export type HandoffResult = {
  opened: "app" | "web" | "none";
  /** The complete text is on the clipboard. */
  copied: boolean;
  /** The complete text travelled in the link, so it is already filled in. */
  inLink: boolean;
  offline: boolean;
};

/** Takes the learner to an assistant of their own. The app never sees the conversation. */
export type HandoffProvider = Common & { kind: "handoff"; send(request: AiRequest): Promise<HandoffResult> };

/** Answers inside the app: an online API or a model on the device. None exists yet. */
export type ChatProvider = Common & {
  kind: "online" | "local";
  isAvailable(): Promise<boolean>;
  complete(request: AiRequest, signal?: AbortSignal): Promise<{ text: string }>;
};

export type AiProvider = HandoffProvider | ChatProvider;
