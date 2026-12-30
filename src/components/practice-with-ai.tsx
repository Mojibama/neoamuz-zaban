import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AI_ACTIVITIES, buildPrompt, type AiActivity, type AiContext } from "@/lib/ai/prompt";
import { assistant } from "@/lib/ai/providers";
import { t } from "@/lib/i18n";
import { can } from "@/platform/entitlements";
import type { HandoffResult } from "@/platform/ai/provider";

function outcome({ copied, inLink, offline }: HandoffResult) {
  const name = assistant.name;
  if (offline) return copied ? t("You are offline. The prompt was copied for later.") : t("You are offline, and copying failed. Copy the prompt below for later.");
  if (copied && inLink) return t("The prompt was copied and filled in. Send it in {provider}.", { provider: name });
  if (copied) return t("The prompt was copied. Paste it in {provider} and send it.", { provider: name });
  if (inLink) return t("The prompt is filled in. Send it in {provider}.", { provider: name });
  return t("Copying failed. Copy the prompt below and paste it in {provider}.", { provider: name });
}

/** Lets the learner pick an activity and take a prepared prompt to their assistant. */
export function PracticeWithAI({
  context,
  activity: initial = "conversation",
  onOpen,
  only,
}: {
  context: () => AiContext;
  activity?: AiActivity;
  onOpen?: (activity: AiActivity) => void;
  /** Limits the list to the activities that fit where the learner came from. */
  only?: readonly AiActivity[];
}) {
  const [activity, setActivity] = useState<AiActivity>(initial);
  const [sent, setSent] = useState<{ prompt: string; result: HandoffResult } | null>(null);
  if (!can("ai.handoff")) return null;
  return (
    <div className="mt-4 rounded-2xl bg-card p-4 shadow-card">
      <label className="block text-sm font-semibold text-muted">
        {t("Activity")}
        <select
          value={activity}
          onChange={(e) => {
            setActivity(e.target.value as AiActivity);
            setSent(null);
          }}
          className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink"
        >
          {Object.entries(AI_ACTIVITIES).filter(([key]) => !only || only.includes(key as AiActivity)).map(([key, label]) => (
            <option key={key} value={key}>{t(label)}</option>
          ))}
        </select>
      </label>
      <Button
        variant="secondary"
        size="lg"
        className="mt-3 w-full"
        onClick={() => {
          const prompt = buildPrompt(context(), activity);
          void assistant.send({ text: prompt }).then(
            (result) => setSent({ prompt, result }),
            () => setSent({ prompt, result: { opened: "none", copied: false, inLink: false, offline: navigator.onLine === false } }),
          );
          onOpen?.(activity);
        }}
      >
        <MessageCircle className="size-4" />
        {t("Practice with {provider}", { provider: assistant.name })}
      </Button>
      {sent ? (
        <div role="status" className="mt-2 text-sm text-muted">
          <p>{outcome(sent.result)}</p>
          <details className="mt-2" open={!sent.result.copied && !sent.result.inLink}>
            <summary className="cursor-pointer font-semibold text-accent">{t("Show the prompt")}</summary>
            <textarea readOnly dir="auto" rows={8} value={sent.prompt} onFocus={(e) => e.target.select()} aria-label={t("Show the prompt")} className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm text-ink" />
          </details>
        </div>
      ) : null}
    </div>
  );
}
