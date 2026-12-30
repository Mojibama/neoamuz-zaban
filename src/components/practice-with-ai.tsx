import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AI_ACTIVITIES, buildPrompt, type AiActivity, type AiContext } from "@/lib/ai/prompt";
import { assistant } from "@/lib/ai/providers";
import { t } from "@/lib/i18n";
import { can } from "@/platform/entitlements";

/** Lets the learner pick an activity and take a prepared prompt to their assistant. */
export function PracticeWithAI({
  context,
  activity: initial = "conversation",
  onOpen,
  only,
  compact = false,
}: {
  context: () => AiContext;
  activity?: AiActivity;
  onOpen?: (activity: AiActivity) => void;
  /** Limits the list to the activities that fit where the learner came from. */
  only?: readonly AiActivity[];
  /** Render only the action button when the surrounding activity card owns the layout. */
  compact?: boolean;
}) {
  const [activity, setActivity] = useState<AiActivity>(initial);
  if (!can("ai.handoff")) return null;
  const choices = Object.entries(AI_ACTIVITIES).filter(([key]) => !only || only.includes(key as AiActivity));
  const showSelector = choices.length > 1;
  return (
    <div className={compact ? "min-w-0" : "mt-4 rounded-2xl bg-card p-4 shadow-card"}>
      {showSelector ? (
        <label className="block text-sm font-semibold text-muted">
          {t("Activity")}
          <select
            value={activity}
            onChange={(e) => {
              setActivity(e.target.value as AiActivity);
            }}
            className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink"
          >
            {choices.map(([key, label]) => (
              <option key={key} value={key}>{t(label)}</option>
            ))}
          </select>
        </label>
      ) : null}
      {compact ? <p className="mb-2 text-xs text-muted">{t("Paste it in ChatGPT and send it.")}</p> : null}
      <Button
        variant="secondary"
        size="lg"
        className={compact ? "w-full" : "mt-3 w-full"}
        onClick={() => {
          const prompt = buildPrompt(context(), activity);
          void assistant.send({ text: prompt }).catch(() => undefined);
          onOpen?.(activity);
        }}
      >
        <MessageCircle className="size-4" />
        {compact ? t("Practice with AI") : t("Practice with {provider}", { provider: assistant.name })}
      </Button>
    </div>
  );
}
